import React from 'react';
import { StyleSheet, View } from 'react-native';
import { Text } from './Text';
import { IconButton } from './IconButton';
import { Icons } from '@/components/icons';
import { strings } from '@/constants/strings';
import { useTheme } from '@/design-system';

type Props = {
  title: string;
  subtitle?: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
  /** Display-size title for tab roots. */
  large?: boolean;
  /** Lets `right` take the whole row, e.g. an expanded search field. */
  fillRight?: boolean;
  /** Renders a back IconButton when `left` is omitted. */
  onBack?: () => void;
};

/**
 * Unified in-app header. Prefer this over native stack headers.
 */
export function AppChrome({
  title,
  subtitle,
  left,
  right,
  large,
  fillRight,
  onBack,
}: Props) {
  const theme = useTheme();

  const leftNode =
    left ??
    (onBack ? (
      <IconButton accessibilityLabel={strings.common.back} onPress={onBack}>
        <Icons.ChevronLeft />
      </IconButton>
    ) : null);

  return (
    <View
      style={[
        styles.row,
        {
          paddingLeft: leftNode ? theme.spacing.sm : theme.spacing.lg,
          paddingRight: theme.spacing.lg,
          paddingTop: theme.spacing.sm,
          paddingBottom: theme.spacing.md,
          gap: theme.spacing.sm,
          minHeight: theme.touchTargets.comfortable,
        },
        large && styles.large,
      ]}
    >
      {leftNode}
      {fillRight ? null : (
        <View style={styles.titles}>
          <Text
            variant={large ? 'display' : 'h2'}
            accessibilityRole="header"
            numberOfLines={1}
          >
            {title}
          </Text>
          {subtitle ? (
            <Text variant="caption" color="textSecondary" numberOfLines={1}>
              {subtitle}
            </Text>
          ) : null}
        </View>
      )}
      {right ? (
        <View style={[styles.trailing, fillRight && styles.fill]}>{right}</View>
      ) : null}
    </View>
  );
}

/** @deprecated Prefer AppChrome — alias kept for gradual migration. */
export const ScreenHeader = AppChrome;

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  /** Same height with and without search open, so the list never jumps. */
  large: {
    minHeight: 84,
  },
  titles: {
    flex: 1,
    justifyContent: 'center',
  },
  trailing: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  fill: {
    flex: 1,
  },
});
