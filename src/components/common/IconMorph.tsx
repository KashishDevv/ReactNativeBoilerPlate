import React, { useEffect } from 'react';
import { StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@/design-system';
import { useReduceMotion } from '@/hooks/useReduceMotion';

type Props = {
  active: boolean;
  activeIcon: React.ReactNode;
  inactiveIcon: React.ReactNode;
};

/** Crossfade morph between two icons (blur approximated via opacity layers). */
export function IconMorph({ active, activeIcon, inactiveIcon }: Props) {
  const theme = useTheme();
  const reduceMotion = useReduceMotion();
  const progress = useSharedValue(active ? 1 : 0);

  useEffect(() => {
    progress.value = withTiming(active ? 1 : 0, {
      duration: reduceMotion ? 1 : theme.motion.duration.normal,
    });
  }, [active, progress, reduceMotion, theme.motion.duration.normal]);

  const activeStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ scale: 0.85 + progress.value * 0.15 }],
  }));
  const inactiveStyle = useAnimatedStyle(() => ({
    opacity: 1 - progress.value,
    transform: [{ scale: 0.85 + (1 - progress.value) * 0.15 }],
  }));

  return (
    <View style={styles.wrap}>
      <Animated.View style={[styles.layer, inactiveStyle]}>{inactiveIcon}</Animated.View>
      <Animated.View style={[styles.layer, activeStyle]}>{activeIcon}</Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: {
    width: 24,
    height: 24,
  },
  layer: {
    ...StyleSheet.absoluteFill,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
