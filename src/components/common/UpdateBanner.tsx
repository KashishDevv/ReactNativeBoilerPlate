import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from './Text';
import { appConfig } from '@/config/appConfig';
import { strings } from '@/constants/strings';
import { useTheme } from '@/design-system';

type Props = {
  onApply?: () => void;
};

/** Stub for CodePush / store update — visibility driven by appConfig.ota */
export function UpdateBanner({ onApply }: Props) {
  const theme = useTheme();
  if (!appConfig.featureFlags.otaUpdates || !appConfig.ota.updateAvailable) {
    return null;
  }

  return (
    <View
      style={[
        styles.banner,
        {
          backgroundColor: theme.colors.surfaceMuted,
          borderBottomColor: theme.colors.border,
          paddingHorizontal: theme.spacing.lg,
          paddingVertical: theme.spacing.sm,
          zIndex: theme.zIndex.banner,
        },
      ]}
    >
      <Text variant="caption" style={styles.message}>
        {strings.update.available}
      </Text>
      <Pressable
        onPress={onApply}
        accessibilityRole="button"
        accessibilityLabel={strings.update.apply}
        hitSlop={theme.hitSlop.sm}
      >
        <Text variant="label" color="accent">
          {strings.update.apply}
        </Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: StyleSheet.hairlineWidth,
  },
  message: {
    flex: 1,
  },
});
