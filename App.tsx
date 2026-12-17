import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { enableFreeze } from 'react-native-screens';
import SplashScreen from 'react-native-splash-screen';
import { AppProviders } from '@/app/AppProviders';
import { RootNavigator } from '@/navigation/RootNavigator';
import { useThemeMode } from '@/design-system';

enableFreeze(true);

function StatusBarThemed() {
  const { resolved } = useThemeMode();
  return (
    <StatusBar
      barStyle={resolved === 'dark' ? 'light-content' : 'dark-content'}
    />
  );
}

function App() {
  useEffect(() => {
    SplashScreen.hide();
  }, []);

  return (
    <AppProviders>
      <StatusBarThemed />
      <RootNavigator />
    </AppProviders>
  );
}

export default App;
