import React, { useEffect } from 'react';
import {
  LayoutChangeEvent,
  Pressable,
  StyleSheet,
  View,
  type ViewStyle,
} from 'react-native';
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from 'react-native-reanimated';
import type { BottomTabBarProps } from '@react-navigation/bottom-tabs';
import { Text } from '@/components/common';
import { useTheme } from '@/design-system';
import { useHaptics } from '@/hooks/useHaptics';
import { useKeyboardVisible } from '@/hooks/useKeyboardVisible';
import { useReduceMotion } from '@/hooks/useReduceMotion';
import { FLOATING_TAB_BAR } from './floatingTabMetrics';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
const TRACK_PAD = 4;

type TabItemProps = {
  focused: boolean;
  label: string;
  accessibilityLabel?: string;
  color: string;
  icon?: (props: {
    focused: boolean;
    color: string;
    size: number;
  }) => React.ReactNode;
  onPress: () => void;
  onLongPress: () => void;
  onLayout?: (e: LayoutChangeEvent) => void;
};

function TabItem({
  focused,
  label,
  accessibilityLabel,
  color,
  icon,
  onPress,
  onLongPress,
  onLayout,
}: TabItemProps) {
  const theme = useTheme();
  const reduceMotion = useReduceMotion();
  const scale = useSharedValue(1);

  const pressStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onLayout={onLayout}
      accessibilityRole="tab"
      accessibilityState={{ selected: focused }}
      accessibilityLabel={accessibilityLabel ?? label}
      hitSlop={theme.hitSlop.sm}
      onPress={onPress}
      onLongPress={onLongPress}
      onPressIn={() => {
        scale.value = reduceMotion
          ? theme.motion.pressScale
          : withSpring(theme.motion.pressScale, theme.motion.spring.snappy);
      }}
      onPressOut={() => {
        scale.value = reduceMotion
          ? 1
          : withSpring(1, theme.motion.spring.gentle);
      }}
      style={[
        styles.item,
        {
          minWidth: FLOATING_TAB_BAR.itemMinWidth,
          minHeight: theme.touchTargets.min,
          gap: theme.spacing.xs,
          paddingHorizontal: theme.spacing.sm,
        },
        pressStyle,
      ]}
    >
      {icon?.({
        focused,
        color,
        size: FLOATING_TAB_BAR.iconSize,
      })}
      <Text
        variant="label"
        style={{ color }}
        numberOfLines={1}
        maxFontSizeMultiplier={1.3}
      >
        {label}
      </Text>
    </AnimatedPressable>
  );
}

/**
 * Floating segmented tab bar — horizontal icon+label, sliding wash,
 * press scale, filled active icons (wired from MainTabs).
 */
export function FloatingTabBar({
  state,
  descriptors,
  navigation,
  insets,
}: BottomTabBarProps) {
  const theme = useTheme();
  const haptics = useHaptics();
  const reduceMotion = useReduceMotion();
  const keyboardVisible = useKeyboardVisible();
  const itemWidth = useSharedValue(0);
  const translate = useSharedValue(0);

  const focusedOptions = descriptors[state.routes[state.index].key]?.options;
  const tabBarStyle = focusedOptions?.tabBarStyle as ViewStyle | undefined;
  const hidden = tabBarStyle?.display === 'none';

  const visibleRoutes = state.routes.filter(route => {
    const { options } = descriptors[route.key];
    return (options as { href?: null }).href !== null;
  });

  const focusedVisibleIndex = Math.max(
    0,
    visibleRoutes.findIndex(
      route => route.key === state.routes[state.index]?.key,
    ),
  );

  useEffect(() => {
    const next = focusedVisibleIndex * itemWidth.value;
    translate.value = reduceMotion
      ? next
      : withSpring(next, theme.motion.spring.snappy);
  }, [
    focusedVisibleIndex,
    itemWidth,
    translate,
    reduceMotion,
    theme.motion.spring.snappy,
  ]);

  const washStyle = useAnimatedStyle(() => ({
    width: Math.max(itemWidth.value, 1),
    transform: [{ translateX: translate.value }],
  }));

  const onTrackLayout = (e: LayoutChangeEvent) => {
    const contentWidth = e.nativeEvent.layout.width - TRACK_PAD * 2;
    if (visibleRoutes.length > 0 && contentWidth > 0) {
      const nextWidth = contentWidth / visibleRoutes.length;
      itemWidth.value = nextWidth;
      translate.value = focusedVisibleIndex * nextWidth;
    }
  };

  if (hidden || keyboardVisible) {
    return null;
  }

  return (
    <View
      pointerEvents="box-none"
      style={[
        styles.anchor,
        {
          bottom: insets.bottom + FLOATING_TAB_BAR.gap,
          paddingHorizontal: FLOATING_TAB_BAR.side,
          zIndex: theme.zIndex.tabBar,
        },
      ]}
    >
      <View
        style={[
          styles.shadowHost,
          {
            maxWidth: FLOATING_TAB_BAR.maxWidth,
            borderRadius: theme.radii.full,
            backgroundColor: theme.colors.surface,
            ...theme.elevation.floating,
          },
        ]}
      >
        <View
          accessibilityRole="tablist"
          onLayout={onTrackLayout}
          style={[
            styles.pill,
            {
              height: FLOATING_TAB_BAR.height,
              borderRadius: theme.radii.full,
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderWidth: StyleSheet.hairlineWidth,
              padding: TRACK_PAD,
            },
          ]}
        >
          <Animated.View
            pointerEvents="none"
            style={[
              styles.wash,
              {
                top: TRACK_PAD,
                bottom: TRACK_PAD,
                left: TRACK_PAD,
                borderRadius: theme.radii.full,
                backgroundColor: theme.colors.selection,
              },
              washStyle,
            ]}
          />

          {visibleRoutes.map(route => {
            const { options } = descriptors[route.key];
            const focused = state.index === state.routes.indexOf(route);
            const label =
              typeof options.tabBarLabel === 'string'
                ? options.tabBarLabel
                : typeof options.title === 'string'
                  ? options.title
                  : route.name;
            const color = focused
              ? theme.colors.tabActive
              : theme.colors.tabInactive;

            return (
              <TabItem
                key={route.key}
                focused={focused}
                label={label}
                accessibilityLabel={
                  options.tabBarAccessibilityLabel ?? label
                }
                color={color}
                icon={options.tabBarIcon}
                onPress={() => {
                  const event = navigation.emit({
                    type: 'tabPress',
                    target: route.key,
                    canPreventDefault: true,
                  });

                  if (!focused && !event.defaultPrevented) {
                    haptics.light();
                    navigation.navigate(route.name, route.params);
                  }
                }}
                onLongPress={() => {
                  navigation.emit({
                    type: 'tabLongPress',
                    target: route.key,
                  });
                }}
              />
            );
          })}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  anchor: {
    position: 'absolute',
    left: 0,
    right: 0,
    alignItems: 'center',
  },
  shadowHost: {
    width: '100%',
  },
  pill: {
    width: '100%',
    flexDirection: 'row',
    alignItems: 'center',
    overflow: 'hidden',
  },
  wash: {
    position: 'absolute',
    left: 0,
  },
  item: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
  },
});
