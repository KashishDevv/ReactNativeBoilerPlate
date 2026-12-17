import React from 'react';
import { StyleSheet, View } from 'react-native';
import { SafeAreaProvider, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Text } from './Text';
import { Icons } from '@/components/icons';
import { strings } from '@/constants/strings';
import { useTheme } from '@/design-system';
import { useAppSelector } from '@/hooks';

/**
 * Offline banner above the app. It fills the top safe area itself, and the
 * nested provider re-measures insets so screens below don't pad for it twice.
 */
export function ConnectionStatus({ children }: { children: React.ReactNode }) {
  const theme = useTheme();
  const insets = useSafeAreaInsets();
  const isOffline = useAppSelector(s => s.ui.isOffline);

  return (
    <View style={[styles.flex, { backgroundColor: theme.colors.background }]}>
      {isOffline ? (
        <View
          accessible
          accessibilityRole="alert"
          accessibilityLiveRegion="polite"
          style={[
            styles.banner,
            {
              backgroundColor: theme.colors.surfaceMuted,
              borderBottomColor: theme.colors.border,
              gap: theme.spacing.sm,
              paddingTop: insets.top + theme.spacing.xs,
              paddingBottom: theme.spacing.sm,
              paddingHorizontal: theme.spacing.lg,
            },
          ]}
        >
          <Icons.WifiOff size={16} color={theme.colors.warning} />
          <Text variant="label">{strings.connection.offline}</Text>
        </View>
      ) : null}
      <SafeAreaProvider style={styles.flex}>{children}</SafeAreaProvider>
    </View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
});
