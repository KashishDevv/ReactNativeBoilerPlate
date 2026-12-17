import React, { useRef } from 'react';
import { StyleSheet, View } from 'react-native';
import { Gesture, GestureDetector } from 'react-native-gesture-handler';
import Animated, {
  Easing,
  ReduceMotion,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { Text } from './Text';
import { useTheme } from '@/design-system';
import { useHaptics } from '@/hooks/useHaptics';

type Props = {
  label: string;
  holdLabel?: string;
  durationMs?: number;
  onConfirm: () => void;
};

/**
 * Press-and-hold for destructive actions. The hold is a safety step, so its
 * duration is kept under Reduce Motion. Screen readers confirm with the
 * standard activate gesture, since a timed hold isn't possible there.
 */
export function HoldToConfirm({
  label,
  holdLabel,
  durationMs = 1200,
  onConfirm,
}: Props) {
  const theme = useTheme();
  const haptics = useHaptics();
  const progress = useSharedValue(0);
  const confirmed = useRef(false);

  const finish = () => {
    if (confirmed.current) {
      return;
    }
    confirmed.current = true;
    haptics.warning();
    onConfirm();
  };

  const gesture = Gesture.LongPress()
    .minDuration(10)
    .onBegin(() => {
      confirmed.current = false;
      progress.value = withTiming(1, { duration: durationMs, easing: Easing.linear, reduceMotion: ReduceMotion.Never }, finished => {
        if (finished) {
          runOnJS(finish)();
        }
      });
    })
    .onFinalize(() => {
      if (progress.value < 1) {
        progress.value = withTiming(0, { duration: theme.motion.duration.fast });
      }
    });

  const fillStyle = useAnimatedStyle(() => ({
    width: `${progress.value * 100}%`,
  }));

  return (
    <GestureDetector gesture={gesture}>
      <View
        accessible
        accessibilityRole="button"
        accessibilityLabel={label}
        accessibilityActions={[{ name: 'activate', label }]}
        onAccessibilityAction={({ nativeEvent }) => {
          if (nativeEvent.actionName === 'activate') {
            confirmed.current = false;
            finish();
          }
        }}
        style={[
          styles.base,
          {
            minHeight: theme.touchTargets.comfortable,
            borderRadius: theme.radii.full,
            backgroundColor: theme.colors.surface,
            borderWidth: StyleSheet.hairlineWidth,
            borderColor: theme.colors.error,
          },
        ]}
      >
        <Animated.View
          style={[
            styles.fill,
            { backgroundColor: theme.colors.accentSoft },
            fillStyle,
          ]}
        />
        <Text variant="button" color="error">
          {holdLabel ?? label}
        </Text>
      </View>
    </GestureDetector>
  );
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  fill: {
    position: 'absolute',
    top: 0,
    bottom: 0,
    left: 0,
  },
});
