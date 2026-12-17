import React, { useEffect, useState, type ComponentRef, type Ref } from 'react';
import {
  StyleSheet,
  TextInput,
  View,
  type TextInputProps,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Text } from './Text';
import { useTheme } from '@/design-system';
import { useReduceMotion } from '@/hooks/useReduceMotion';

type Props = TextInputProps & {
  ref?: Ref<ComponentRef<typeof TextInput>>;
  label?: string;
  error?: string;
  /** Control inside the field's right edge, e.g. show/hide password. */
  trailing?: React.ReactNode;
  containerStyle?: ViewStyle;
};

export function TextField({
  ref,
  label,
  error,
  trailing,
  containerStyle,
  style,
  onFocus,
  onBlur,
  editable = true,
  ...rest
}: Props) {
  const theme = useTheme();
  const reduceMotion = useReduceMotion();
  const [focused, setFocused] = useState(false);
  const shake = useSharedValue(0);

  useEffect(() => {
    if (!error || reduceMotion) {
      return;
    }
    shake.value = withSequence(
      withTiming(-6, { duration: 40 }),
      withSpring(0, theme.motion.spring.snappy),
    );
  }, [error, reduceMotion, shake, theme.motion.spring.snappy]);

  const shakeStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: shake.value }],
  }));

  const borderColor = error
    ? theme.colors.error
    : focused
      ? theme.colors.accent
      : theme.colors.borderStrong;

  return (
    <View style={[{ gap: theme.spacing.sm }, containerStyle]}>
      {label ? <Text variant="label">{label}</Text> : null}
      <Animated.View
        style={[
          styles.shell,
          {
            minHeight: theme.touchTargets.comfortable,
            borderRadius: theme.radii.md,
            borderColor,
            backgroundColor: editable
              ? theme.colors.surface
              : theme.colors.surfaceMuted,
          },
          shakeStyle,
        ]}
      >
        <TextInput
          ref={ref}
          accessibilityLabel={error && label ? `${label}, ${error}` : label}
          accessibilityState={{ disabled: !editable }}
          placeholderTextColor={theme.colors.muted}
          selectionColor={theme.colors.accent}
          editable={editable}
          onFocus={e => {
            setFocused(true);
            onFocus?.(e);
          }}
          onBlur={e => {
            setFocused(false);
            onBlur?.(e);
          }}
          style={[
            styles.input,
            {
              // No lineHeight: iOS misaligns single-line input text with it.
              fontFamily: theme.typography.body.fontFamily,
              fontSize: theme.typography.body.fontSize,
              color: theme.colors.text,
              paddingHorizontal: theme.spacing.lg,
              paddingVertical: theme.spacing.md,
            },
            style,
          ]}
          {...rest}
        />
        {trailing}
      </Animated.View>
      {error ? (
        <Text variant="caption" color="error" accessibilityLiveRegion="polite">
          {error}
        </Text>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  shell: {
    flexDirection: 'row',
    alignItems: 'center',
    // Constant width, so focus and error states never shift the layout.
    borderWidth: 1.5,
  },
  input: {
    flex: 1,
  },
});
