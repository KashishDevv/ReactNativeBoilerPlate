import type { NativeStackNavigationOptions } from '@react-navigation/native-stack';
import { useTheme } from '@/design-system';

/** Shared by every native stack. Screens draw their own header (`AppChrome`). */
export function useStackScreenOptions(): NativeStackNavigationOptions {
  const theme = useTheme();
  return {
    headerShown: false,
    contentStyle: { backgroundColor: theme.colors.background },
    // react-native-screens owns the iOS status bar, so RN's StatusBar can't set it.
    statusBarStyle: theme.mode === 'dark' ? 'light' : 'dark',
  };
}
