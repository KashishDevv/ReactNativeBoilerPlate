import React from 'react';
import { StyleSheet, View } from 'react-native';
import { useTheme } from '@/design-system';

type Props = {
  /** Flush hairline for grouped rows. Spaced adds vertical margin. */
  flush?: boolean;
};

export function Divider({ flush = false }: Props) {
  const theme = useTheme();
  return (
    <View
      style={[
        { height: StyleSheet.hairlineWidth, backgroundColor: theme.colors.border },
        !flush && { marginVertical: theme.spacing.sm },
      ]}
    />
  );
}
