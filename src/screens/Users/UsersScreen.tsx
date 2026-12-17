import React, { useCallback, useMemo, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import { FlashList } from '@shopify/flash-list';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaScreen } from '@/layouts/SafeAreaScreen';
import {
  AppChrome,
  Avatar,
  Button,
  EmptyState,
  ErrorState,
  ListRow,
  PullToRefresh,
  SearchField,
  Skeleton,
  SkeletonHandoff,
  Text,
} from '@/components/common';
import { Icons } from '@/components/icons';
import { strings } from '@/constants/strings';
import { Routes } from '@/constants/routes';
import { useTheme } from '@/design-system';
import { useAppDispatch, useListPagination } from '@/hooks';
import { showToast } from '@/features/ui/uiSlice';
import { useGetUsersQuery } from '@/features/users/usersApi';
import { toApiError } from '@/services/api/normalizeError';
import { useFloatingTabBarClearance } from '@/navigation/useFloatingTabBarClearance';
import type { HomeStackParamList } from '@/types/navigation';
import { buildDirectory, type DirectoryItem } from './directory';
import { createUsersStyles } from './Users.styles';

type Props = NativeStackScreenProps<
  HomeStackParamList,
  typeof Routes.UsersList
>;

const SKELETON_ROWS = 8;
const AVATAR_SIZE = 44;

export function UsersScreen({ navigation }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => createUsersStyles(theme), [theme]);
  const dispatch = useAppDispatch();
  const tabBarClearance = useFloatingTabBarClearance();
  const [searchExpanded, setSearchExpanded] = useState(false);
  const [pulled, setPulled] = useState(false);
  const {
    query,
    setQuery,
    appliedQuery,
    pageSize,
    skip,
    nextPage,
    reset,
  } = useListPagination();

  // `currentData` (not `data`) so a new search never shows the old results.
  const { currentData, isFetching, isError, error, refetch } = useGetUsersQuery({
    limit: pageSize,
    skip,
    q: appliedQuery || undefined,
  });

  const users = currentData?.users;
  const total = currentData?.total ?? 0;
  const items = useMemo(() => buildDirectory(users ?? []), [users]);
  const letterIndices = useMemo(
    () => items.flatMap((item, i) => (item.type === 'letter' ? [i] : [])),
    [items],
  );
  const hasMore = !!users && users.length < total;

  const closeSearch = () => {
    setQuery('');
    setSearchExpanded(false);
  };

  const onEndReached = () => {
    // After a failed page, wait for an explicit retry instead of looping.
    if (hasMore && !isFetching && !isError) {
      setPulled(false);
      nextPage();
    }
  };

  const onRefresh = async () => {
    setPulled(true);
    if (skip > 0) {
      // Changing the page back to 0 triggers the request by itself.
      reset();
      return;
    }
    const result = await refetch();
    if (result.isError) {
      dispatch(
        showToast({ message: strings.users.refreshError, tone: 'error' }),
      );
    }
  };

  const renderItem = useCallback(
    ({ item }: { item: DirectoryItem }) => {
      if (item.type === 'letter') {
        return (
          <View style={styles.letter}>
            <Text variant="h2" accessibilityRole="header">
              {item.letter}
            </Text>
          </View>
        );
      }
      const { user, position } = item;
      const role = user.company?.title ?? user.email;
      return (
        <ListRow
          variant="grouped"
          position={position}
          title={
            <>
              <Text>{user.firstName} </Text>
              {user.lastName}
            </>
          }
          accessibilityLabel={`${user.firstName} ${user.lastName}, ${role}`}
          subtitle={role}
          left={
            <Avatar
              firstName={user.firstName}
              lastName={user.lastName}
              uri={user.image}
            />
          }
          onPress={() =>
            navigation.navigate(Routes.UserDetail, { userId: user.id })
          }
        />
      );
    },
    [navigation, styles],
  );

  const subtitle = !users
    ? undefined
    : appliedQuery
      ? strings.users.results(total, appliedQuery)
      : strings.users.count(total);

  const footer = !users?.length ? null : isError ? (
    <View style={styles.footer}>
      <Text color="textSecondary">{strings.users.moreError}</Text>
      <Button
        title={strings.common.retry}
        variant="secondary"
        onPress={() => refetch()}
      />
    </View>
  ) : isFetching && !pulled ? (
    <View style={styles.footer}>
      <ActivityIndicator
        color={theme.colors.primary}
        accessibilityLabel={strings.common.loading}
      />
    </View>
  ) : null;

  return (
    <SafeAreaScreen>
      <View style={styles.screen}>
        <AppChrome
          large
          title={strings.users.title}
          subtitle={subtitle}
          fillRight={searchExpanded}
          right={
            <SearchField
              value={query}
              onChangeText={setQuery}
              expanded={searchExpanded}
              onExpandedChange={setSearchExpanded}
            />
          }
        />

        <SkeletonHandoff
          loading={!users && !isError}
          skeleton={<DirectorySkeleton styles={styles} />}
        >
          {users ? (
            <FlashList
              data={items}
              keyExtractor={item => item.key}
              getItemType={item => item.type}
              stickyHeaderIndices={letterIndices}
              renderItem={renderItem}
              onEndReached={onEndReached}
              onEndReachedThreshold={0.6}
              keyboardShouldPersistTaps="handled"
              keyboardDismissMode="on-drag"
              contentContainerStyle={{ paddingBottom: tabBarClearance }}
              refreshControl={
                <PullToRefresh
                  refreshing={pulled && isFetching}
                  onRefresh={onRefresh}
                />
              }
              ListEmptyComponent={
                appliedQuery ? (
                  <EmptyState
                    title={strings.users.emptySearchTitle}
                    body={strings.users.emptySearchBody(appliedQuery)}
                    actionLabel={strings.users.clearSearch}
                    onAction={closeSearch}
                  />
                ) : (
                  <EmptyState
                    title={strings.users.emptyTitle}
                    body={strings.users.emptyBody}
                    icon={<Icons.Users size={26} color={theme.colors.primary} />}
                    actionLabel={strings.common.retry}
                    onAction={() => refetch()}
                  />
                )
              }
              ListFooterComponent={footer}
            />
          ) : (
            <ErrorState
              title={strings.users.errorTitle}
              body={toApiError(error).message}
              onRetry={() => refetch()}
            />
          )}
        </SkeletonHandoff>
      </View>
    </SafeAreaScreen>
  );
}

function DirectorySkeleton({
  styles,
}: {
  styles: ReturnType<typeof createUsersStyles>;
}) {
  return (
    <View style={styles.skeletonGroup}>
      {Array.from({ length: SKELETON_ROWS }, (_, i) => (
        <View key={i} style={styles.skeletonRow}>
          <Skeleton
            width={AVATAR_SIZE}
            height={AVATAR_SIZE}
            style={styles.skeletonAvatar}
          />
          <View style={styles.skeletonCopy}>
            <Skeleton width={i % 2 ? '48%' : '60%'} height={14} />
            <Skeleton width={i % 3 ? '36%' : '28%'} height={12} />
          </View>
        </View>
      ))}
    </View>
  );
}
