import React, { useMemo } from 'react';
import { Linking, ScrollView, View } from 'react-native';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import { SafeAreaScreen } from '@/layouts/SafeAreaScreen';
import {
  AppChrome,
  Avatar,
  EmptyState,
  ErrorState,
  InfoRow,
  InfoSection,
  Skeleton,
  SkeletonHandoff,
  Text,
} from '@/components/common';
import type { Routes } from '@/constants/routes';
import { Icons } from '@/components/icons';
import { strings } from '@/constants/strings';
import { useTheme } from '@/design-system';
import { useAppDispatch } from '@/hooks';
import { showToast } from '@/features/ui/uiSlice';
import { useGetUserByIdQuery } from '@/features/users/usersApi';
import { toApiError } from '@/services/api/normalizeError';
import type { HomeStackParamList } from '@/types/navigation';
import type { User } from '@/types/user';
import { createUserDetailStyles } from './UserDetail.styles';

type Props = NativeStackScreenProps<
  HomeStackParamList,
  typeof Routes.UserDetail
>;

export function UserDetailScreen({ route, navigation }: Props) {
  const theme = useTheme();
  const styles = useMemo(() => createUserDetailStyles(theme), [theme]);
  const { currentData: user, isError, error, refetch } = useGetUserByIdQuery(
    route.params.userId,
  );
  const apiError = isError ? toApiError(error) : null;

  return (
    <SafeAreaScreen edges={['top', 'left', 'right', 'bottom']}>
      <AppChrome title={strings.detail.title} onBack={navigation.goBack} />
      <SkeletonHandoff
        loading={!user && !isError}
        skeleton={
          <View style={styles.content}>
            <View style={styles.identity}>
              <Skeleton width={88} height={88} style={styles.skeletonAvatar} />
              <Skeleton width="62%" height={28} />
              <Skeleton width="44%" height={16} />
            </View>
            <Skeleton height={112} style={styles.skeletonGroup} />
            <Skeleton height={168} style={styles.skeletonGroup} />
          </View>
        }
      >
        {user ? (
          <Profile user={user} styles={styles} />
        ) : apiError?.status === 404 ? (
          <EmptyState
            title={strings.detail.notFoundTitle}
            body={strings.detail.notFoundBody}
            icon={<Icons.User size={26} color={theme.colors.primary} />}
            actionLabel={strings.common.back}
            onAction={navigation.goBack}
          />
        ) : (
          <ErrorState
            title={strings.detail.errorTitle}
            body={apiError?.message}
            onRetry={() => refetch()}
          />
        )}
      </SkeletonHandoff>
    </SafeAreaScreen>
  );
}

function Profile({
  user,
  styles,
}: {
  user: User;
  styles: ReturnType<typeof createUserDetailStyles>;
}) {
  const theme = useTheme();
  const dispatch = useAppDispatch();
  const location = [user.address?.city, user.address?.state, user.address?.country]
    .filter(Boolean)
    .join(', ');

  const open = (url: string) =>
    Linking.openURL(url).catch(() =>
      dispatch(showToast({ message: strings.detail.noHandler, tone: 'error' })),
    );

  return (
    <ScrollView contentContainerStyle={styles.content}>
      <View style={styles.identity}>
        <Avatar
          size="lg"
          firstName={user.firstName}
          lastName={user.lastName}
          uri={user.image}
        />
        <View style={styles.names}>
          <Text variant="display" accessibilityRole="header">
            {user.firstName} {user.lastName}
          </Text>
          {user.company?.title ? (
            <Text color="textSecondary">{user.company.title}</Text>
          ) : null}
        </View>
      </View>

      <InfoSection title={strings.detail.contact}>
        <InfoRow
          label={strings.detail.email}
          value={user.email}
          accessibilityHint={strings.detail.emailHint}
          onPress={() => open(`mailto:${encodeURI(user.email)}`)}
          trailing={<Icons.Mail size={18} color={theme.colors.accent} />}
        />
        {user.phone ? (
          <InfoRow
            label={strings.detail.phone}
            value={user.phone}
            accessibilityHint={strings.detail.phoneHint}
            onPress={() => open(`tel:${user.phone?.replace(/[^\d+]/g, '')}`)}
            trailing={<Icons.Phone size={18} color={theme.colors.accent} />}
          />
        ) : null}
        {location ? (
          <InfoRow label={strings.detail.location} value={location} />
        ) : null}
      </InfoSection>

      <InfoSection title={strings.detail.work}>
        {user.company?.name ? (
          <InfoRow label={strings.detail.company} value={user.company.name} />
        ) : null}
        {user.company?.department ? (
          <InfoRow
            label={strings.detail.department}
            value={user.company.department}
          />
        ) : null}
      </InfoSection>
    </ScrollView>
  );
}
