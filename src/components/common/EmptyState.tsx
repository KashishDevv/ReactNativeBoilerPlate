import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text, Heading } from './Text';
import { Button } from './Button';
import { AnimatedEntrance } from './AnimatedEntrance';
import { Icons } from '@/components/icons';
import { useTheme, type AppTheme } from '@/design-system';

type Props = {
  title: string;
  body?: string;
  actionLabel?: string;
  onAction?: () => void;
  icon?: React.ReactNode;
};

function createStyles(theme: AppTheme) {
  return StyleSheet.create({
    root: {
      alignItems: 'center',
      paddingHorizontal: theme.spacing.xl,
      paddingVertical: theme.spacing.xxxl,
      gap: theme.spacing.md,
    },
    iconWrap: {
      width: 56,
      height: 56,
      borderRadius: theme.radii.full,
      backgroundColor: theme.colors.selection,
      alignItems: 'center',
      justifyContent: 'center',
      marginBottom: theme.spacing.xs,
    },
    centered: {
      textAlign: 'center',
    },
    action: {
      marginTop: theme.spacing.sm,
      alignSelf: 'stretch',
    },
  });
}

export function EmptyState({
  title,
  body,
  actionLabel,
  onAction,
  icon,
}: Props) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <AnimatedEntrance delayMs={theme.motion.stagger.item}>
      <View style={styles.root}>
        <View style={styles.iconWrap}>
          {icon ?? <Icons.Search size={26} color={theme.colors.primary} />}
        </View>
        <Heading level={3} style={styles.centered}>
          {title}
        </Heading>
        {body ? (
          <Text color="textSecondary" style={styles.centered}>
            {body}
          </Text>
        ) : null}
        {actionLabel && onAction ? (
          <Button
            title={actionLabel}
            variant="secondary"
            onPress={onAction}
            style={styles.action}
          />
        ) : null}
      </View>
    </AnimatedEntrance>
  );
}
