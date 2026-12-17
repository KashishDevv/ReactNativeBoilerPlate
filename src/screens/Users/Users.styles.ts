import { StyleSheet } from 'react-native';
import type { AppTheme } from '@/design-system';

export function createUsersStyles(theme: AppTheme) {
  return StyleSheet.create({
    screen: {
      flex: 1,
    },
    letter: {
      paddingHorizontal: theme.spacing.xl,
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.sm,
      backgroundColor: theme.colors.background,
    },
    footer: {
      padding: theme.spacing.lg,
      alignItems: 'center',
      gap: theme.spacing.sm,
    },
    skeletonGroup: {
      marginHorizontal: theme.spacing.lg,
      marginTop: theme.spacing.xxxl,
      borderRadius: theme.radii.lg,
      backgroundColor: theme.colors.surface,
    },
    skeletonRow: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.md,
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.md,
    },
    skeletonAvatar: {
      borderRadius: theme.radii.full,
    },
    skeletonCopy: {
      flex: 1,
      gap: theme.spacing.sm,
    },
  });
}
