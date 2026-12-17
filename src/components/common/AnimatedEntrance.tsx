import React, { useEffect } from 'react';
import { ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@/design-system';
import { useReduceMotion } from '@/hooks/useReduceMotion';

type Props = {
  children: React.ReactNode;
  delayMs?: number;
  style?: ViewStyle;
};

/** Staggered fade + rise entrance. Quiet when Reduce Motion is on. */
export function AnimatedEntrance({ children, delayMs = 0, style }: Props) {
  const theme = useTheme();
  const reduceMotion = useReduceMotion();
  const progress = useSharedValue(reduceMotion ? 1 : 0);
  const translateY = useSharedValue(
    reduceMotion ? 0 : theme.motion.entranceOffset,
  );

  useEffect(() => {
    if (reduceMotion) {
      progress.value = 1;
      translateY.value = 0;
      return;
    }
    progress.value = withDelay(
      delayMs,
      withTiming(1, { duration: theme.motion.duration.normal }),
    );
    translateY.value = withDelay(
      delayMs,
      withSpring(0, theme.motion.spring.gentle),
    );
  }, [delayMs, progress, reduceMotion, theme.motion, translateY]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{ translateY: translateY.value }],
  }));

  return (
    <Animated.View style={[animatedStyle, style]}>{children}</Animated.View>
  );
}
