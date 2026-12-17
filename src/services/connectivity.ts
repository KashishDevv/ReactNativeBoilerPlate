import NetInfo from '@react-native-community/netinfo';
import { setupListeners } from '@reduxjs/toolkit/query';
import type { Store } from '@reduxjs/toolkit';
import { strings } from '@/constants/strings';
import { setOffline, showToast } from '@/features/ui/uiSlice';

/** One NetInfo subscription: drives `ui.isOffline` and RTK Query reconnects. */
export function startConnectivityListener(
  store: Pick<Store<{ ui: { isOffline: boolean } }>, 'dispatch' | 'getState'>,
): () => void {
  return setupListeners(store.dispatch, (dispatch, { onOnline, onOffline }) =>
    NetInfo.addEventListener(({ isConnected, isInternetReachable }) => {
      // `null` means "not determined yet", not offline.
      const offline = isConnected === false || isInternetReachable === false;
      if (offline === store.getState().ui.isOffline) {
        return;
      }
      dispatch(setOffline(offline));
      if (offline) {
        dispatch(onOffline());
      } else {
        dispatch(onOnline());
        dispatch(showToast({ message: strings.connection.online, tone: 'success' }));
      }
    }),
  );
}
