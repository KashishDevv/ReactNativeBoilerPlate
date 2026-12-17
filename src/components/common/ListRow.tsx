import React from 'react';
import { Pressable, StyleSheet, View, type ViewStyle } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import { Text } from './Text';
import { Icons } from '@/components/icons';
import { useTheme } from '@/design-system';
import { useReduceMotion } from '@/hooks/useReduceMotion';

type RowPosition = 'first' | 'middle' | 'last' | 'only';

type Props = {
  title: React.ReactNode;
  /** Needed when `title` is not a plain string. */
  accessibilityLabel?: string;
  subtitle?: string;
  onPress?: () => void;
  left?: React.ReactNode;
  right?: React.ReactNode;
  showChevron?: boolean;
  /** Grouped inset list (SaaS directory) vs floating card. */
  variant?: 'grouped' | 'card';
  position?: RowPosition;
};

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function groupedCorners(
  position: RowPosition,
  radius: number,
): ViewStyle {
  switch (position) {
    case 'only':
      return { borderRadius: radius };
    case 'first':
      return {
        borderTopLeftRadius: radius,
        borderTopRightRadius: radius,
      };
    case 'last':
      return {
        borderBottomLeftRadius: radius,
        borderBottomRightRadius: radius,
      };
    default:
      return {};
  }
}

export function ListRow({
  title,
  accessibilityLabel,
  subtitle,
  onPress,
  left,
  right,
  showChevron = true,
  variant = 'grouped',
  position = 'middle',
}: Props) {
  const theme = useTheme();
  const reduceMotion = useReduceMotion();
  const scale = useSharedValue(1);
  const chevronX = useSharedValue(0);
  const pressed = useSharedValue(0);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
    backgroundColor:
      pressed.value > 0.5 ? theme.colors.selection : theme.colors.surface,
  }));

  const chevronStyle = useAnimatedStyle(() => ({
    transform: [{ translateX: chevronX.value }],
  }));

  const isGrouped = variant === 'grouped';
  return (
    <AnimatedPressable
      onPress={onPress}
      disabled={!onPress}
      accessible
      accessibilityLabel={accessibilityLabel}
      accessibilityRole={onPress ? 'button' : undefined}
      onPressIn={() => {
        if (reduceMotion) {
          pressed.value = 1;
          return;
        }
        // Scaling one slice of a joined group would tear its edges.
        if (variant === 'card') {
          scale.value = withTiming(theme.motion.pressScale, {
            duration: theme.motion.duration.instant,
          });
        }
        chevronX.value = withSpring(3, theme.motion.spring.snappy);
        pressed.value = withTiming(1, { duration: theme.motion.duration.fast });
      }}
      onPressOut={() => {
        scale.value = withSpring(1, theme.motion.spring.snappy);
        chevronX.value = withSpring(0, theme.motion.spring.gentle);
        pressed.value = withTiming(0, { duration: theme.motion.duration.fast });
      }}
      style={[
        styles.row,
        {
          minHeight: theme.touchTargets.min,
          marginHorizontal: theme.spacing.lg,
          paddingHorizontal: theme.spacing.lg,
          paddingVertical: theme.spacing.md,
          gap: theme.spacing.md,
          borderColor: theme.colors.border,
          ...(isGrouped
            ? {
                borderLeftWidth: StyleSheet.hairlineWidth,
                borderRightWidth: StyleSheet.hairlineWidth,
                borderTopWidth:
                  position === 'first' || position === 'only'
                    ? StyleSheet.hairlineWidth
                    : 0,
                borderBottomWidth: StyleSheet.hairlineWidth,
                ...groupedCorners(position, theme.radii.lg),
              }
            : {
                marginBottom: theme.spacing.sm,
                borderRadius: theme.radii.lg,
                borderWidth: StyleSheet.hairlineWidth,
                ...theme.elevation.sm,
              }),
        },
        animatedStyle,
      ]}
    >
      {left ? <View>{left}</View> : null}
      <View style={[styles.content, { gap: theme.spacing.xxs }]}>
        <Text variant="bodyStrong" numberOfLines={1}>
          {title}
        </Text>
        {subtitle ? (
          <Text variant="caption" color="textSecondary" numberOfLines={1}>
            {subtitle}
          </Text>
        ) : null}
      </View>
      {right}
      {showChevron && onPress ? (
        <Animated.View style={chevronStyle}>
          <Icons.ChevronRight size={18} color={theme.colors.muted} />
        </Animated.View>
      ) : null}
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  content: {
    flex: 1,
  },
});
