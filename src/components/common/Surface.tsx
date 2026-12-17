import React from 'react';
import { StyleSheet, View, ViewProps, ViewStyle } from 'react-native';
import { useTheme } from '@/design-system';

type SurfaceVariant = 'default' | 'card' | 'hero' | 'grouped';

type Props = ViewProps & {
  elevated?: boolean;
  muted?: boolean;
  variant?: SurfaceVariant;
  style?: ViewStyle;
};

/**
 * Surface container — prefer `grouped` (hairline inset) for clusters;
 * reserve `card` / elevation for interactive islands.
 */
export function Surface({
  elevated,
  muted,
  variant = 'default',
  style,
  children,
  ...rest
}: Props) {
  const theme = useTheme();
  const isGrouped = variant === 'grouped';
  const isCard = variant === 'card' || elevated;
  const isHero = variant === 'hero';

  return (
    <View
      style={[
        {
          backgroundColor: muted
            ? theme.colors.surfaceMuted
            : theme.colors.surface,
          borderRadius: isGrouped
            ? theme.radii.lg
            : isCard || isHero
              ? theme.radii.xl
              : theme.radii.lg,
          borderWidth: StyleSheet.hairlineWidth,
          borderColor: theme.colors.border,
          padding: isHero
            ? theme.spacing.xl
            : isGrouped
              ? 0
              : theme.spacing.lg,
          ...(isHero
            ? theme.elevation.md
            : isCard
              ? theme.elevation.sm
              : theme.elevation.none),
        },
        isGrouped && styles.clipped,
        style,
      ]}
      {...rest}
    >
      {children}
    </View>
  );
}

export function Card(props: Props) {
  return <Surface variant="card" {...props} />;
}

const styles = StyleSheet.create({
  clipped: {
    overflow: 'hidden',
  },
});
