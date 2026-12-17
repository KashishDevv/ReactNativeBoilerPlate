import { StyleSheet } from 'react-native';
import type { AppTheme } from '@/design-system';

export function createMeStyles(theme: AppTheme) {
  return StyleSheet.create({
    content: {
      paddingHorizontal: theme.spacing.lg,
      gap: theme.spacing.xl,
    },
    card: {
      overflow: 'hidden',
      minHeight: 216,
      justifyContent: 'space-between',
      gap: theme.spacing.xl,
      padding: theme.spacing.xl,
      borderRadius: theme.radii.xl,
      backgroundColor: theme.colors.hero,
    },
    names: {
      gap: theme.spacing.xs,
    },
    name: {
      color: theme.colors.onHero,
    },
    email: {
      color: theme.colors.onHeroMuted,
    },
    profileError: {
      flexDirection: 'row',
      flexWrap: 'wrap',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: theme.spacing.md,
    },
    skeletonGroup: {
      borderRadius: theme.radii.lg,
    },
  });
}
