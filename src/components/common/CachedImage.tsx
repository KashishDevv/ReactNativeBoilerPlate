import React from 'react';
import { Image, StyleSheet, View, type ImageProps } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import { useTheme } from '@/design-system';
import { useReduceMotion } from '@/hooks/useReduceMotion';

/** Image that fades in over a placeholder wash. */
export function CachedImage({ style, onLoad, ...rest }: ImageProps) {
  const theme = useTheme();
  const reduceMotion = useReduceMotion();
  const opacity = useSharedValue(0);
  const imageStyle = useAnimatedStyle(() => ({ opacity: opacity.value }));

  return (
    <View style={[styles.base, { backgroundColor: theme.colors.skeleton }, style]}>
      <Animated.View style={[StyleSheet.absoluteFill, imageStyle]}>
        <Image
          resizeMode="cover"
          {...rest}
          style={StyleSheet.absoluteFill}
          onLoad={e => {
            opacity.value = reduceMotion
              ? 1
              : withTiming(1, { duration: theme.motion.duration.normal });
            onLoad?.(e);
          }}
        />
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  base: {
    overflow: 'hidden',
  },
});
