import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { useAppSelector } from '@/hooks';
import { navigationRef } from '@/utils/navigationRef';
import { AuthStack } from './AuthStack';
import { MainTabs } from './MainTabs';
import { useTheme, useThemeMode } from '@/design-system';

export function RootNavigator() {
  const isAuthenticated = useAppSelector(s => s.auth.isAuthenticated);
  const theme = useTheme();
  const { resolved } = useThemeMode();

  const navTheme = {
    ...(resolved === 'dark' ? DarkTheme : DefaultTheme),
    colors: {
      ...(resolved === 'dark' ? DarkTheme.colors : DefaultTheme.colors),
      background: theme.colors.background,
      card: theme.colors.surface,
      text: theme.colors.text,
      border: theme.colors.border,
      primary: theme.colors.accent,
    },
  };

  return (
    <NavigationContainer ref={navigationRef} theme={navTheme}>
      {isAuthenticated ? <MainTabs /> : <AuthStack />}
    </NavigationContainer>
  );
}
