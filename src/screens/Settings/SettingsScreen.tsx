import React, { useMemo } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaScreen } from '@/layouts/SafeAreaScreen';
import {
  AppChrome,
  HoldToConfirm,
  IconMorph,
  InfoRow,
  InfoSection,
  Tabs,
  Text,
} from '@/components/common';
import { Icons } from '@/components/icons';
import { strings } from '@/constants/strings';
import { appConfig } from '@/config/appConfig';
import { useTheme } from '@/design-system';
import type { ThemeMode } from '@/design-system/themes/theme';
import { useAppDispatch, useAppSelector } from '@/hooks';
import { logout } from '@/features/auth/authSlice';
import { setThemeMode } from '@/features/ui/uiSlice';
import { useFloatingTabBarClearance } from '@/navigation/useFloatingTabBarClearance';
import { DeveloperTools } from './DeveloperTools';
import { createSettingsStyles } from './Settings.styles';

const THEME_OPTIONS: { key: ThemeMode; label: string }[] = [
  { key: 'light', label: strings.settings.themeLight },
  { key: 'dark', label: strings.settings.themeDark },
  { key: 'system', label: strings.settings.themeSystem },
];

export function SettingsScreen() {
  const theme = useTheme();
  const styles = useMemo(() => createSettingsStyles(theme), [theme]);
  const tabBarClearance = useFloatingTabBarClearance();
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector(s => s.ui.themeMode);
  const isOffline = useAppSelector(s => s.ui.isOffline);

  return (
    <SafeAreaScreen>
      <AppChrome large title={strings.settings.title} />
      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: tabBarClearance },
        ]}
      >
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text
              variant="label"
              color="textSecondary"
              accessibilityRole="header"
            >
              {strings.settings.theme}
            </Text>
            <IconMorph
              active={theme.mode === 'dark'}
              activeIcon={<Icons.Moon size={18} />}
              inactiveIcon={<Icons.Sun size={18} />}
            />
          </View>
          <Tabs
            accessibilityLabel={strings.settings.theme}
            value={themeMode}
            onChange={key => dispatch(setThemeMode(key as ThemeMode))}
            items={THEME_OPTIONS}
          />
        </View>

        <InfoSection title={strings.settings.about}>
          <InfoRow
            label={strings.settings.version}
            value={`${appConfig.build.version} (${appConfig.build.buildNumber})`}
          />
          <InfoRow
            label={strings.settings.connection}
            value={
              isOffline ? strings.connection.offline : strings.settings.online
            }
            valueColor={isOffline ? 'error' : 'textSecondary'}
          />
          <InfoRow label={strings.settings.environment} value={appConfig.env} />
        </InfoSection>

        {__DEV__ ? <DeveloperTools styles={styles} /> : null}

        <HoldToConfirm
          label={strings.auth.logoutCta}
          holdLabel={strings.auth.logoutHoldHint}
          onConfirm={() => dispatch(logout())}
        />
      </ScrollView>
    </SafeAreaScreen>
  );
}
