import React, { useEffect } from 'react';
import { Pressable, StyleSheet } from 'react-native';
import Animated, {
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { useTheme } from '@/design-system';
import { useHaptics } from '@/hooks/useHaptics';
import { useReduceMotion } from '@/hooks/useReduceMotion';

type Props = {
  value: boolean;
  onValueChange: (next: boolean) => void;
  accessibilityLabel: string;
};

export function Switch({ value, onValueChange, accessibilityLabel }: Props) {
  const theme = useTheme();
  const haptics = useHaptics();
  const reduceMotion = useReduceMotion();
  const progress = useSharedValue(value ? 1 : 0);
  const squash = useSharedValue(1);

  useEffect(() => {
    progress.value = reduceMotion
      ? value
        ? 1
        : 0
      : withSpring(value ? 1 : 0, theme.motion.spring.squash);
    if (!reduceMotion) {
      squash.value = withSpring(1.25, theme.motion.spring.squash, () => {
        squash.value = withSpring(1, theme.motion.spring.gentle);
      });
    }
  }, [value, progress, squash, reduceMotion, theme.motion.spring]);

  const trackStyle = useAnimatedStyle(() => ({
    backgroundColor: progress.value > 0.5 ? theme.colors.accent : theme.colors.borderStrong,
  }));

  const thumbStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: interpolate(progress.value, [0, 1], [2, 22]) },
      { scaleX: squash.value },
      { scaleY: 2 - squash.value },
    ],
  }));

  return (
    <Pressable
      accessibilityRole="switch"
      accessibilityState={{ checked: value }}
      accessibilityLabel={accessibilityLabel}
      onPress={() => {
        haptics.light();
        onValueChange(!value);
      }}
      style={[styles.target, { minHeight: theme.touchTargets.min }]}
    >
      <Animated.View
        style={[
          styles.track,
          {
            borderRadius: theme.radii.full,
          },
          trackStyle,
        ]}
      >
        <Animated.View
          style={[
            styles.thumb,
            {
              borderRadius: theme.radii.full,
              backgroundColor: theme.colors.surface,
            },
            thumbStyle,
          ]}
        />
      </Animated.View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  target: {
    justifyContent: 'center',
  },
  track: {
    width: 48,
    height: 28,
    justifyContent: 'center',
  },
  thumb: {
    width: 24,
    height: 24,
    position: 'absolute',
  },
});
