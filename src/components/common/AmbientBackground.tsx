import React, { useEffect } from 'react';
import { StyleSheet } from 'react-native';
import Animated, {
  Easing,
  cancelAnimation,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
} from 'react-native-reanimated';
import Svg, { Path } from 'react-native-svg';
import { useTheme } from '@/design-system';
import { useReduceMotion } from '@/hooks/useReduceMotion';

type Props = {
  /** `full` on the auth field; `soft` inside the identity panel. */
  intensity?: 'full' | 'soft';
  /** Line color. Defaults to the theme's primary. */
  color?: string;
};

const SIZE = 420;
const CENTER = SIZE / 2;

/** A closed, gently irregular ring — like a contour on a survey map. */
function contour(radius: number): string {
  const steps = 48;
  const points = Array.from({ length: steps }, (_, i) => {
    const a = (i / steps) * Math.PI * 2;
    const r =
      radius *
      (1 + 0.11 * Math.sin(a * 2 + 0.6) + 0.06 * Math.sin(a * 3 + radius / 60));
    return [CENTER + r * Math.cos(a), CENTER + r * 0.86 * Math.sin(a)];
  });
  const mid = (i: number) => {
    const [x1, y1] = points[i % steps];
    const [x2, y2] = points[(i + 1) % steps];
    return `${((x1 + x2) / 2).toFixed(1)} ${((y1 + y2) / 2).toFixed(1)}`;
  };
  return `M${mid(0)}${points
    .map((_, i) => {
      const [x, y] = points[(i + 1) % steps];
      return `Q${x.toFixed(1)} ${y.toFixed(1)} ${mid(i + 1)}`;
    })
    .join('')}Z`;
}

const CONTOURS = [26, 48, 70, 92, 114, 136, 158, 178].map(contour);

/** Brand motif: map contour lines with a slow drift. Decorative only. */
export function AmbientBackground({ intensity = 'full', color }: Props) {
  const theme = useTheme();
  const reduceMotion = useReduceMotion();
  const drift = useSharedValue(0);
  const soft = intensity === 'soft';

  useEffect(() => {
    if (reduceMotion) {
      drift.value = 0;
      return;
    }
    drift.value = withRepeat(
      withTiming(1, {
        duration: theme.motion.duration.ambient,
        easing: Easing.inOut(Easing.sin),
      }),
      -1,
      true,
    );
    return () => cancelAnimation(drift);
  }, [drift, reduceMotion, theme.motion.duration.ambient]);

  const driftStyle = useAnimatedStyle(() => ({
    transform: [
      { translateX: drift.value * -10 },
      { translateY: drift.value * 8 },
      { rotate: `${drift.value * 4}deg` },
    ],
  }));

  return (
    <Animated.View
      pointerEvents="none"
      accessibilityElementsHidden
      importantForAccessibility="no-hide-descendants"
      style={[styles.field, soft ? styles.soft : styles.full, driftStyle]}
    >
      <Svg width={SIZE} height={SIZE}>
        {CONTOURS.map(d => (
          <Path
            key={d}
            d={d}
            fill="none"
            stroke={color ?? theme.colors.primary}
            strokeWidth={1.25}
            strokeOpacity={soft ? 0.2 : 0.16}
          />
        ))}
      </Svg>
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  field: {
    position: 'absolute',
    width: SIZE,
    height: SIZE,
  },
  full: {
    top: -110,
    right: -150,
  },
  soft: {
    top: -170,
    right: -170,
  },
});
