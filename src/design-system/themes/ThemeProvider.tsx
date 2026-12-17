import React, { createContext, useContext, useEffect, useMemo } from 'react';
import { Appearance, useColorScheme } from 'react-native';
import { useSelector } from 'react-redux';
import type { RootState } from '@/app/store';
import { AppTheme, createTheme, ResolvedTheme, ThemeMode } from './theme';

type ThemeContextValue = {
  theme: AppTheme;
  themeMode: ThemeMode;
  resolved: ResolvedTheme;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const themeMode = useSelector((s: RootState) => s.ui.themeMode);
  const system = useColorScheme();

  const resolved: ResolvedTheme =
    themeMode === 'system' ? (system === 'dark' ? 'dark' : 'light') : themeMode;

  // Keeps the status bar, keyboard and system dialogs in step with the app.
  useEffect(() => {
    Appearance.setColorScheme(themeMode === 'system' ? 'unspecified' : themeMode);
  }, [themeMode]);

  const value = useMemo(
    () => ({
      theme: createTheme(resolved),
      themeMode,
      resolved,
    }),
    [themeMode, resolved],
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme(): AppTheme {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    // Fallback before provider mounts (e.g. tests)
    const system = Appearance.getColorScheme() === 'dark' ? 'dark' : 'light';
    return createTheme(system);
  }
  return ctx.theme;
}

export function useThemeMode() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    return {
      themeMode: 'system' as ThemeMode,
      resolved: (Appearance.getColorScheme() === 'dark' ? 'dark' : 'light') as ResolvedTheme,
    };
  }
  return { themeMode: ctx.themeMode, resolved: ctx.resolved };
}
