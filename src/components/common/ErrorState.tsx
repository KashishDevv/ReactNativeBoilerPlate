import React, { useMemo } from 'react';
import { StyleSheet, View } from 'react-native';
import { Text, Heading } from './Text';
import { Button } from './Button';
import { AnimatedEntrance } from './AnimatedEntrance';
import { Icons } from '@/components/icons';
import { strings } from '@/constants/strings';
import { useTheme, type AppTheme } from '@/design-system';

type Props = {
  title: string;
  body?: string;
  onRetry?: () => void | Promise<unknown>;
  retryLabel?: string;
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
      backgroundColor: theme.colors.accentSoft,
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

export function ErrorState({
  title,
  body,
  onRetry,
  retryLabel = strings.common.retry,
}: Props) {
  const theme = useTheme();
  const styles = useMemo(() => createStyles(theme), [theme]);

  return (
    <AnimatedEntrance delayMs={theme.motion.stagger.item}>
      <View style={styles.root} accessibilityLiveRegion="polite">
        <View style={styles.iconWrap}>
          <Icons.AlertTriangle size={26} color={theme.colors.accent} />
        </View>
        <Heading level={3} style={styles.centered}>
          {title}
        </Heading>
        {body ? (
          <Text color="textSecondary" style={styles.centered}>
            {body}
          </Text>
        ) : null}
        {onRetry ? (
          <Button
            title={retryLabel}
            variant="secondary"
            onPress={onRetry}
            style={styles.action}
          />
        ) : null}
      </View>
    </AnimatedEntrance>
  );
}
