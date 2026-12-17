import React from 'react';
import { RefreshControl, RefreshControlProps } from 'react-native';
import { useTheme } from '@/design-system';

type Props = Omit<RefreshControlProps, 'colors' | 'tintColor'>;

export function PullToRefresh(props: Props) {
  const theme = useTheme();
  return (
    <RefreshControl
      tintColor={theme.colors.accent}
      colors={[theme.colors.accent]}
      {...props}
    />
  );
}
