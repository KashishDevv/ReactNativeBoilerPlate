import React, { useEffect } from 'react';
import { StyleSheet, useColorScheme, View } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { PersistGate } from 'redux-persist/integration/react';
import { store, persistor } from '@/app/store';
import { ThemeProvider } from '@/design-system';
import { darkColors, lightColors } from '@/design-system/tokens';
import {
  ConnectionStatus,
  ErrorBoundary,
  Toast,
  UpdateBanner,
} from '@/components/common';
import { logger } from '@/services/logger';
import { startConnectivityListener } from '@/services/connectivity';
import { bootstrapSession } from '@/features/auth/bootstrapSession';

function SessionBootstrap({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    bootstrapSession(store.dispatch, store.getState).catch(error =>
      logger.error('auth:bootstrap', error),
    );
    return startConnectivityListener(store);
  }, []);

  return <>{children}</>;
}

/** Plain brand field: rehydration takes a few frames, so no skeleton flash. */
function PersistSplash() {
  const isDark = useColorScheme() === 'dark';
  const { background } = isDark ? darkColors : lightColors;
  return <View style={[splash.flex, { backgroundColor: background }]} />;
}

export function AppProviders({ children }: { children: React.ReactNode }) {
  return (
    <GestureHandlerRootView style={splash.flex}>
      <SafeAreaProvider>
        <Provider store={store}>
          <PersistGate loading={<PersistSplash />} persistor={persistor}>
            <ThemeProvider>
              <ErrorBoundary>
                <SessionBootstrap>
                  <ConnectionStatus>
                    <UpdateBanner />
                    {children}
                  </ConnectionStatus>
                  <Toast />
                </SessionBootstrap>
              </ErrorBoundary>
            </ThemeProvider>
          </PersistGate>
        </Provider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}

const splash = StyleSheet.create({
  flex: { flex: 1 },
});
