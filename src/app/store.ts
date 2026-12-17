import { configureStore, combineReducers } from '@reduxjs/toolkit';
import {
  persistStore,
  persistReducer,
  createTransform,
  FLUSH,
  REHYDRATE,
  PAUSE,
  PERSIST,
  PURGE,
  REGISTER,
  type Persistor,
} from 'redux-persist';
import autoMergeLevel2 from 'redux-persist/lib/stateReconciler/autoMergeLevel2';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { baseApi } from '@/services/api/baseApi';
import authReducer from '@/features/auth/authSlice';
import { sessionListener } from '@/features/auth/sessionListener';
import uiReducer from '@/features/ui/uiSlice';
import counterReducer from '@/features/counter/counterSlice';
import '@/features/users/usersApi';

const rootReducer = combineReducers({
  auth: authReducer,
  ui: uiReducer,
  counter: counterReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

/**
 * Persist preferences and the session flag only. Transient state (offline,
 * toasts, an in-flight sign-in) must never come back after a restart.
 */
const PERSISTED_KEYS: Record<string, readonly string[]> = {
  auth: ['isAuthenticated', 'userEmail'],
  ui: ['themeMode'],
};

function pickPersisted(slice: object, key: PropertyKey) {
  const allowed = PERSISTED_KEYS[String(key)] ?? [];
  return Object.fromEntries(
    Object.entries(slice).filter(([name]) => allowed.includes(name)),
  );
}

const persistedReducer = persistReducer<ReturnType<typeof rootReducer>>(
  {
    key: 'root',
    storage: AsyncStorage,
    whitelist: Object.keys(PERSISTED_KEYS),
    // Filter on read too: older installs stored whole slices.
    transforms: [createTransform(pickPersisted, pickPersisted)],
    stateReconciler: autoMergeLevel2,
  },
  rootReducer,
);

function createStore() {
  return configureStore({
    reducer: persistedReducer,
    middleware: getDefaultMiddleware =>
      getDefaultMiddleware({
        serializableCheck: {
          ignoredActions: [FLUSH, REHYDRATE, PAUSE, PERSIST, PURGE, REGISTER],
        },
      })
        .prepend(sessionListener.middleware)
        .concat(baseApi.middleware),
  });
}

type AppStore = ReturnType<typeof createStore>;

type StoreBundle = {
  store: AppStore;
  persistor: Persistor;
};

function createStoreBundle(): StoreBundle {
  const store = createStore();
  return {
    store,
    persistor: persistStore(store),
  };
}

/**
 * Fast Refresh recreates this module; reuse one store so RTK Query hooks
 * do not stay subscribed to a discarded Provider store.
 */
function getStoreBundle(): StoreBundle {
  if (__DEV__) {
    const globalRef = globalThis as typeof globalThis & {
      __RN_STORE_BUNDLE__?: StoreBundle;
    };

    if (!globalRef.__RN_STORE_BUNDLE__) {
      globalRef.__RN_STORE_BUNDLE__ = createStoreBundle();
    } else {
      // Pick up reducer changes from Fast Refresh without swapping store identity.
      globalRef.__RN_STORE_BUNDLE__.store.replaceReducer(persistedReducer);
    }

    return globalRef.__RN_STORE_BUNDLE__;
  }

  return createStoreBundle();
}

const bundle = getStoreBundle();

export const store = bundle.store;
export const persistor = bundle.persistor;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
