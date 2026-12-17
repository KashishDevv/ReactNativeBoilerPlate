import { createSlice, nanoid, type PayloadAction } from '@reduxjs/toolkit';
import type { ThemeMode } from '@/design-system/themes/theme';

export type ToastTone = 'default' | 'success' | 'error';

type ToastState = { id: string; message: string; tone: ToastTone };

type UiState = {
  themeMode: ThemeMode;
  isOffline: boolean;
  toast: ToastState | null;
};

const initialState: UiState = {
  themeMode: 'system',
  isOffline: false,
  toast: null,
};

const uiSlice = createSlice({
  name: 'ui',
  initialState,
  reducers: {
    setThemeMode(state, action: PayloadAction<ThemeMode>) {
      state.themeMode = action.payload;
    },
    setOffline(state, action: PayloadAction<boolean>) {
      state.isOffline = action.payload;
    },
    showToast: {
      reducer(state, action: PayloadAction<ToastState>) {
        state.toast = action.payload;
      },
      prepare: ({ message, tone = 'default' }: { message: string; tone?: ToastTone }) => ({
        payload: { id: nanoid(), message, tone },
      }),
    },
    /** Pass the id so a stale timer can't dismiss a newer toast. */
    clearToast(state, action: PayloadAction<string>) {
      if (state.toast?.id === action.payload) {
        state.toast = null;
      }
    },
  },
});

export const { setThemeMode, setOffline, showToast, clearToast } = uiSlice.actions;
export default uiSlice.reducer;
