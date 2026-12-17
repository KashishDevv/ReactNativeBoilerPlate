import { StyleSheet } from 'react-native';
import type { AppTheme } from '@/design-system';

export function createLoginStyles(theme: AppTheme) {
  return StyleSheet.create({
    headline: {
      gap: theme.spacing.sm,
    },
    form: {
      gap: theme.spacing.lg,
    },
    formError: {
      flexDirection: 'row',
      alignItems: 'center',
      gap: theme.spacing.sm,
      padding: theme.spacing.md,
      borderRadius: theme.radii.md,
      backgroundColor: theme.colors.accentSoft,
    },
    formErrorText: {
      flex: 1,
    },
  });
}
