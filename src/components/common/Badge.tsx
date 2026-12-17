import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Text } from './Text';
import { useTheme } from '@/design-system';
import { useReduceMotion } from '@/hooks/useReduceMotion';

type Props = {
  label: string;
  tone?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'accent';
};

export function Badge({ label, tone = 'default' }: Props) {
  const theme = useTheme();
  const reduceMotion = useReduceMotion();
  const scale = useSharedValue(reduceMotion ? 1 : 0.86);

  useEffect(() => {
    scale.value = reduceMotion
      ? 1
      : withSpring(1, theme.motion.spring.snappy);
  }, [reduceMotion, scale, theme.motion.spring.snappy]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const palette = (() => {
    switch (tone) {
      case 'success':
        return {
          bg: theme.colors.successMuted,
          fg: theme.colors.success,
        };
      case 'warning':
        return {
          bg: theme.colors.warningMuted,
          fg: theme.colors.warning,
        };
      case 'error':
      case 'accent':
        return {
          bg: theme.colors.accentSoft,
          fg: theme.colors.error,
        };
      case 'info':
        return {
          bg: theme.colors.selection,
          fg: theme.colors.primary,
        };
      default:
        return {
          bg: theme.colors.surfaceMuted,
          fg: theme.colors.text,
        };
    }
  })();

  return (
    <Animated.View
      style={[
        styles.badge,
        {
          backgroundColor: palette.bg,
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.xs,
          borderRadius: theme.radii.full,
        },
        animatedStyle,
      ]}
    >
      <Text variant="label" style={{ color: palette.fg }}>
        {label}
      </Text>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignSelf: 'flex-start',
  },
});
