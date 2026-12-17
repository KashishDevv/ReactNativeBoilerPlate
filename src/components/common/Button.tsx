import React, { useEffect, useRef, useState } from 'react';
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Text } from './Text';
import { strings } from '@/constants/strings';
import { useTheme } from '@/design-system';
import { useHaptics } from '@/hooks/useHaptics';
import { useReduceMotion } from '@/hooks/useReduceMotion';

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
export type ButtonState = 'idle' | 'loading' | 'success';

type Props = {
  title: string;
  onPress?: () => void | Promise<unknown>;
  variant?: ButtonVariant;
  disabled?: boolean;
  loading?: boolean;
  /** Show a brief "Done" confirmation after an async `onPress` resolves. */
  confirmSuccess?: boolean;
  style?: ViewStyle;
  testID?: string;
  accessibilityLabel?: string;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function Button({
  title,
  onPress,
  variant = 'primary',
  disabled,
  loading: loadingProp,
  confirmSuccess = false,
  style,
  testID,
  accessibilityLabel,
}: Props) {
  const theme = useTheme();
  const haptics = useHaptics();
  const reduceMotion = useReduceMotion();
  const [internalState, setInternalState] = useState<ButtonState>('idle');
  const scale = useSharedValue(1);
  const pulse = useSharedValue(1);

  const loading = loadingProp || internalState === 'loading';
  const success = internalState === 'success';

  useEffect(() => {
    if (success && !reduceMotion) {
      pulse.value = withSequence(
        withSpring(1.04, theme.motion.spring.snappy),
        withSpring(1, theme.motion.spring.gentle),
      );
    }
  }, [success, reduceMotion, pulse, theme.motion.spring]);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value * pulse.value }],
  }));

  const colors = getVariantColors(variant, theme);

  // A ref, not state: two taps can land before the next render.
  const busy = useRef(false);
  const resetTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(resetTimer.current), []);

  const handlePress = async () => {
    if (disabled || loading || busy.current || !onPress) {
      return;
    }
    const result = onPress();
    // Duck-typed: RTK Query and polyfilled promises can fail `instanceof`.
    if (typeof result?.then !== 'function') {
      return;
    }
    busy.current = true;
    setInternalState('loading');
    try {
      await result;
      if (confirmSuccess) {
        setInternalState('success');
        haptics.success();
        resetTimer.current = setTimeout(() => setInternalState('idle'), 900);
      } else {
        setInternalState('idle');
      }
    } catch {
      setInternalState('idle');
      haptics.error();
    } finally {
      busy.current = false;
    }
  };

  return (
    <AnimatedPressable
      testID={testID}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel ?? title}
      accessibilityState={{ disabled: !!disabled || loading, busy: loading }}
      disabled={disabled || loading}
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
      onPress={handlePress}
      style={[
        styles.base,
        {
          minHeight: theme.touchTargets.comfortable - 4,
          borderRadius: theme.radii.full,
          backgroundColor: colors.bg,
          borderColor: colors.border,
          paddingHorizontal: theme.spacing.xl,
          paddingVertical: theme.spacing.sm,
        },
        (variant === 'ghost' || variant === 'secondary') && styles.outlined,
        animatedStyle,
        disabled && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={colors.fg} />
      ) : (
        <Text variant="button" numberOfLines={2} style={[styles.label, { color: colors.fg }]}>
          {success ? strings.common.done : title}
        </Text>
      )}
    </AnimatedPressable>
  );
}

function getVariantColors(
  variant: ButtonVariant,
  theme: ReturnType<typeof useTheme>,
) {
  switch (variant) {
    case 'secondary':
      return {
        bg: theme.colors.surface,
        fg: theme.colors.primary,
        border: theme.colors.primary,
      };
    case 'ghost':
      return {
        bg: 'transparent',
        fg: theme.colors.text,
        border: theme.colors.border,
      };
    case 'danger':
      return {
        bg: theme.colors.danger,
        fg: theme.colors.onDanger,
        border: theme.colors.danger,
      };
    case 'primary':
    default:
      return {
        bg: theme.colors.accentStrong,
        fg: theme.colors.onAccent,
        border: theme.colors.accentStrong,
      };
  }
}

const styles = StyleSheet.create({
  base: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  outlined: {
    borderWidth: 1,
  },
  label: {
    textAlign: 'center',
  },
  disabled: {
    opacity: 0.5,
  },
});
