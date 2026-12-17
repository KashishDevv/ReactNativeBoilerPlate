import React from 'react';
import { Pressable, StyleSheet, ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@/design-system';
import { useReduceMotion } from '@/hooks/useReduceMotion';

type Props = {
  onPress?: () => void;
  children: React.ReactNode;
  accessibilityLabel: string;
  style?: ViewStyle;
  disabled?: boolean;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function IconButton({
  onPress,
  children,
  accessibilityLabel,
  style,
  disabled,
}: Props) {
  const theme = useTheme();
  const reduceMotion = useReduceMotion();
  const scale = useSharedValue(1);
  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel}
      hitSlop={theme.hitSlop.md}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      onPressIn={() => {
        if (!reduceMotion) {
          scale.value = withTiming(theme.motion.pressScale, {
            duration: theme.motion.duration.instant,
          });
        }
      }}
      onPressOut={() => {
        scale.value = withSpring(1, theme.motion.spring.snappy);
      }}
      style={[
        styles.base,
        {
          width: theme.touchTargets.icon,
          height: theme.touchTargets.icon,
          borderRadius: theme.radii.full,
        },
        disabled && styles.disabled,
        animatedStyle,
        style,
      ]}
    >
      {children}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.4,
  },
});
