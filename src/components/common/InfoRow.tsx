import React from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from './Text';
import { Surface } from './Surface';
import { Divider } from './Divider';
import { useTheme } from '@/design-system';

type RowProps = {
  label: string;
  value?: string;
  valueColor?: 'textSecondary' | 'error';
  /** Trailing affordance, e.g. an icon for tappable rows. */
  trailing?: React.ReactNode;
  onPress?: () => void;
  accessibilityHint?: string;
};

/** Label / value line for grouped details. Stacks when the value is long. */
export function InfoRow({
  label,
  value,
  valueColor = 'textSecondary',
  trailing,
  onPress,
  accessibilityHint,
}: RowProps) {
  const theme = useTheme();
  const rowStyle = {
    minHeight: theme.touchTargets.comfortable,
    paddingHorizontal: theme.spacing.lg,
    paddingVertical: theme.spacing.md,
    gap: theme.spacing.md,
  };
  const content = (
    <>
      <View style={[styles.copy, { columnGap: theme.spacing.lg }]}>
        <Text variant="bodyStrong">{label}</Text>
        {value ? (
          <Text color={valueColor} style={styles.value}>
            {value}
          </Text>
        ) : null}
      </View>
      {trailing}
    </>
  );

  if (!onPress) {
    return (
      <View accessible style={[styles.row, rowStyle]}>
        {content}
      </View>
    );
  }
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={value ? `${label}, ${value}` : label}
      accessibilityHint={accessibilityHint}
      onPress={onPress}
      style={({ pressed }) => [
        styles.row,
        rowStyle,
        pressed && { backgroundColor: theme.colors.selection },
      ]}
    >
      {content}
    </Pressable>
  );
}

type SectionProps = {
  title?: string;
  children: React.ReactNode;
};

/** Titled grouped surface; inserts hairlines between whichever rows render. */
export function InfoSection({ title, children }: SectionProps) {
  const theme = useTheme();
  const rows = React.Children.toArray(children);
  if (rows.length === 0) {
    return null;
  }
  return (
    <View style={{ gap: theme.spacing.sm }}>
      {title ? (
        <Text
          variant="label"
          color="textSecondary"
          accessibilityRole="header"
          style={{ paddingHorizontal: theme.spacing.xs }}
        >
          {title}
        </Text>
      ) : null}
      <Surface variant="grouped">
        {rows.map((row, i) => (
          <React.Fragment key={i}>
            {i > 0 ? <Divider flush /> : null}
            {row}
          </React.Fragment>
        ))}
      </Surface>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  copy: {
    flex: 1,
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  value: {
    flexShrink: 1,
  },
});
