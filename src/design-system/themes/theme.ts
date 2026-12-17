import { ColorTokens, darkColors, lightColors, spacing, radii, elevation, motion, zIndex, touchTargets, hitSlop } from '../tokens';
import { typography } from '../typography';

export type ThemeMode = 'light' | 'dark' | 'system';
export type ResolvedTheme = 'light' | 'dark';

export type AppTheme = {
  mode: ResolvedTheme;
  colors: ColorTokens;
  spacing: typeof spacing;
  radii: typeof radii;
  elevation: typeof elevation;
  motion: typeof motion;
  zIndex: typeof zIndex;
  touchTargets: typeof touchTargets;
  hitSlop: typeof hitSlop;
  typography: typeof typography;
};

export function createTheme(mode: ResolvedTheme): AppTheme {
  return {
    mode,
    colors: mode === 'dark' ? darkColors : lightColors,
    spacing,
    radii,
    elevation,
    motion,
    zIndex,
    touchTargets,
    hitSlop,
    typography,
  };
}
