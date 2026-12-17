import { StyleSheet } from 'react-native';
import type { AppTheme } from '@/design-system';

export function createUserDetailStyles(theme: AppTheme) {
  return StyleSheet.create({
    screen: {
      flex: 1,
    },
    content: {
      paddingHorizontal: theme.spacing.lg,
      paddingBottom: theme.spacing.xxxl,
      gap: theme.spacing.xl,
    },
    identity: {
      paddingHorizontal: theme.spacing.xs,
      paddingVertical: theme.spacing.sm,
      gap: theme.spacing.lg,
    },
    names: {
      gap: theme.spacing.xs,
    },
    skeletonAvatar: {
      borderRadius: theme.radii.full,
    },
    skeletonGroup: {
      borderRadius: theme.radii.lg,
    },
  });
}
