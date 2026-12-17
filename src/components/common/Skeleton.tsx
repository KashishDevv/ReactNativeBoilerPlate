import React, { useEffect } from 'react';
import { StyleSheet, View, ViewStyle } from 'react-native';
import Animated, {
  cancelAnimation,
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import { strings } from '@/constants/strings';
import { useTheme } from '@/design-system';
import { useReduceMotion } from '@/hooks/useReduceMotion';

type SkeletonProps = {
  width?: number | `${number}%`;
  height?: number;
  style?: ViewStyle;
};

export function Skeleton({ width = '100%', height = 16, style }: SkeletonProps) {
  const theme = useTheme();
  const reduceMotion = useReduceMotion();
  const opacity = useSharedValue(0.5);

  useEffect(() => {
    if (reduceMotion) {
      opacity.value = 0.7;
      return;
    }
    opacity.value = withRepeat(
      withTiming(1, { duration: theme.motion.duration.slow * 2 }),
      -1,
      true,
    );
    return () => cancelAnimation(opacity);
  }, [opacity, reduceMotion, theme.motion.duration.slow]);

  const animatedStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius: theme.radii.sm,
          backgroundColor: theme.colors.skeleton,
        },
        animatedStyle,
        style,
      ]}
    />
  );
}

type HandoffProps = {
  loading: boolean;
  skeleton: React.ReactNode;
  children: React.ReactNode;
  style?: ViewStyle;
};

/**
 * Shows the skeleton, then fades the content in. Only one of the two is ever
 * mounted, so loading never renders empty states or leaves animations running.
 */
export function SkeletonHandoff({
  loading,
  skeleton,
  children,
  style,
}: HandoffProps) {
  const theme = useTheme();
  return loading ? (
    <View
      key="skeleton"
      accessible
      accessibilityLabel={strings.common.loading}
      accessibilityState={{ busy: true }}
      style={[styles.flex, style]}
    >
      {skeleton}
    </View>
  ) : (
    <Animated.View
      key="content"
      entering={FadeIn.duration(theme.motion.duration.normal)}
      style={[styles.flex, style]}
    >
      {children}
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  flex: { flex: 1 },
});
