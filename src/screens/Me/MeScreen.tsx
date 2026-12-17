import React, { useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import type { BottomTabNavigationProp } from '@react-navigation/bottom-tabs';
import { useNavigation } from '@react-navigation/native';
import { SafeAreaScreen } from '@/layouts/SafeAreaScreen';
import {
  AmbientBackground,
  AppChrome,
  Avatar,
  Button,
  InfoRow,
  InfoSection,
  PullToRefresh,
  Skeleton,
  Text,
} from '@/components/common';
import { Icons } from '@/components/icons';
import { Routes } from '@/constants/routes';
import { strings } from '@/constants/strings';
import { useTheme } from '@/design-system';
import { useAppSelector } from '@/hooks';
import { useGetMeQuery } from '@/features/auth/authApi';
import { useFloatingTabBarClearance } from '@/navigation/useFloatingTabBarClearance';
import type { MainTabParamList } from '@/types/navigation';
import { createMeStyles } from './Me.styles';

export function MeScreen() {
  const theme = useTheme();
  const styles = useMemo(() => createMeStyles(theme), [theme]);
  const tabBarClearance = useFloatingTabBarClearance();
  const navigation =
    useNavigation<BottomTabNavigationProp<MainTabParamList>>();
  const savedEmail = useAppSelector(s => s.auth.userEmail);
  const { data: me, isFetching, isError, refetch } = useGetMeQuery();

  // The saved email keeps the card meaningful offline and while loading.
  const email = me?.email ?? savedEmail ?? strings.me.emailUnavailable;
  const name = me ? `${me.firstName} ${me.lastName}` : null;

  return (
    <SafeAreaScreen>
      <AppChrome large title={strings.me.title} />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: tabBarClearance },
        ]}
        refreshControl={
          <PullToRefresh
            refreshing={!!me && isFetching}
            onRefresh={() => {
              refetch();
            }}
          />
        }
      >
        <View style={styles.card}>
          <AmbientBackground intensity="soft" color={theme.colors.onHero} />
          <Avatar
            size="lg"
            firstName={me?.firstName ?? savedEmail ?? ''}
            lastName={me?.lastName}
            uri={me?.image}
          />
          <View accessible style={styles.names}>
            {name ? (
              <Text variant="h1" style={styles.name}>
                {name}
              </Text>
            ) : null}
            <Text style={styles.email}>{email}</Text>
          </View>
        </View>

        {me ? (
          <InfoSection title={strings.me.details}>
            {me.company?.title ? (
              <InfoRow label={strings.me.role} value={me.company.title} />
            ) : null}
            {me.company?.department ? (
              <InfoRow
                label={strings.detail.department}
                value={me.company.department}
              />
            ) : null}
            {me.company?.name ? (
              <InfoRow label={strings.detail.company} value={me.company.name} />
            ) : null}
            {me.phone ? (
              <InfoRow label={strings.detail.phone} value={me.phone} />
            ) : null}
          </InfoSection>
        ) : isError ? (
          <View accessibilityLiveRegion="polite" style={styles.profileError}>
            <Text color="textSecondary">{strings.me.profileError}</Text>
            <Button
              title={strings.common.retry}
              variant="secondary"
              onPress={() => refetch()}
            />
          </View>
        ) : (
          <Skeleton height={168} style={styles.skeletonGroup} />
        )}

        <InfoSection>
          <InfoRow
            label={strings.me.openSettings}
            onPress={() =>
              navigation.navigate(Routes.SettingsTab, {
                screen: Routes.Settings,
              })
            }
            trailing={
              <Icons.ChevronRight size={18} color={theme.colors.muted} />
            }
          />
        </InfoSection>
      </ScrollView>
    </SafeAreaScreen>
  );
}
