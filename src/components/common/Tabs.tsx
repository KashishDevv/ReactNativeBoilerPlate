import React, { useEffect } from 'react';
import { LayoutChangeEvent, Pressable, StyleSheet, View } from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import { Text } from './Text';
import { useTheme } from '@/design-system';
import { useHaptics } from '@/hooks/useHaptics';
import { useReduceMotion } from '@/hooks/useReduceMotion';

type TabItem = { key: string; label: string };

type Props = {
  items: TabItem[];
  value: string;
  onChange: (key: string) => void;
  accessibilityLabel?: string;
};

export function Tabs({ items, value, onChange, accessibilityLabel }: Props) {
  const theme = useTheme();
  const haptics = useHaptics();
  const reduceMotion = useReduceMotion();
  const index = Math.max(
    0,
    items.findIndex(i => i.key === value),
  );
  const width = useSharedValue(0);
  const translate = useSharedValue(0);

  useEffect(() => {
    const next = index * width.value;
    translate.value = reduceMotion
      ? next
      : withSpring(next, theme.motion.spring.snappy);
  }, [index, width, translate, reduceMotion, theme.motion.spring.snappy]);

  const pillStyle = useAnimatedStyle(() => ({
    width: width.value || 1,
    transform: [{ translateX: translate.value }],
  }));

  const onLayoutItem = (e: LayoutChangeEvent) => {
    width.value = e.nativeEvent.layout.width;
    // First layout (and rotation) places the pill without gliding.
    translate.value = index * e.nativeEvent.layout.width;
  };

  return (
    <View
      accessibilityRole="tablist"
      accessibilityLabel={accessibilityLabel}
      style={[
        styles.track,
        {
          backgroundColor: theme.colors.selection,
          borderRadius: theme.radii.full,
          padding: theme.spacing.xxs,
        },
      ]}
    >
      <Animated.View
        style={[
          styles.pill,
          {
            backgroundColor: theme.colors.surface,
            borderRadius: theme.radii.full,
            ...theme.elevation.sm,
          },
          pillStyle,
        ]}
      />
      {items.map((item, i) => (
        <Pressable
          key={item.key}
          onLayout={i === 0 ? onLayoutItem : undefined}
          accessibilityRole="tab"
          accessibilityState={{ selected: item.key === value }}
          onPress={() => {
            if (item.key === value) {
              return;
            }
            haptics.light();
            onChange(item.key);
          }}
          style={[styles.item, { minHeight: theme.touchTargets.min }]}
        >
          <Text
            variant="label"
            color={item.key === value ? 'text' : 'textSecondary'}
          >
            {item.label}
          </Text>
        </Pressable>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  track: {
    flexDirection: 'row',
    position: 'relative',
  },
  item: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
  pill: {
    position: 'absolute',
    top: 2,
    bottom: 2,
    left: 2,
  },
});
