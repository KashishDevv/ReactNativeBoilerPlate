import { StyleSheet } from 'react-native';
import type { AppTheme } from '@/design-system';

export function createSettingsStyles(theme: AppTheme) {
  return StyleSheet.create({
    content: {
      paddingHorizontal: theme.spacing.lg,
      gap: theme.spacing.xl,
    },
    section: {
      gap: theme.spacing.sm,
    },
    sectionHeader: {
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      paddingHorizontal: theme.spacing.xs,
    },
    disclosureOpen: {
      transform: [{ rotate: '90deg' }],
    },
    counterActions: {
      flexDirection: 'row',
      gap: theme.spacing.sm,
    },
    devButton: {
      flex: 1,
      minWidth: 0,
      paddingHorizontal: theme.spacing.sm,
    },
  });
}
