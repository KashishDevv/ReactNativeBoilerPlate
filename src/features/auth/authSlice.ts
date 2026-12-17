import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { strings } from '@/constants/strings';
import { clearTokens, setTokens } from '@/services/secureStorage';
import { baseApi } from '@/services/api/baseApi';
import { toApiError } from '@/services/api/normalizeError';
import { logger } from '@/services/logger';
import type { LoginRequest } from '@/types/auth';
import { authApi } from './authApi';

type AuthState = {
  isAuthenticated: boolean;
  userEmail: string | null;
  status: 'idle' | 'loading' | 'failed';
  error: string | null;
};

const initialState: AuthState = {
  isAuthenticated: false,
  userEmail: null,
  status: 'idle',
  error: null,
};

export const login = createAsyncThunk<
  { email: string },
  LoginRequest,
  { rejectValue: string }
>(
  'auth/login',
  async (credentials, { dispatch, rejectWithValue }) => {
    // `track: false` keeps the token response out of the Redux cache.
    const result = await dispatch(
      authApi.endpoints.login.initiate(credentials, { track: false }),
    );
    if (!result.data) {
      const { status, message } = toApiError(result.error);
      return rejectWithValue(
        status === 400 || status === 401 ? strings.auth.loginInvalid : message,
      );
    }
    try {
      await setTokens(result.data);
    } catch (error) {
      logger.error('auth:storeTokens', error);
      return rejectWithValue(strings.auth.loginStorageFailed);
    }
    return { email: result.data.email };
  },
  {
    // Guards against a double tap / keyboard submit racing the button.
    condition: (_, { getState }) =>
      (getState() as { auth: AuthState }).auth.status !== 'loading',
  },
);

/** Always signs out locally, even when the Keychain is unavailable. */
export const logout = createAsyncThunk('auth/logout', async (_, { dispatch }) => {
  try {
    await clearTokens();
  } catch (error) {
    logger.error('auth:clearTokens', error);
  }
  dispatch(signedOut());
  dispatch(baseApi.util.resetApiState());
});

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    signedOut: () => initialState,
    /** Server rejected the refresh token. Side effects: `sessionListener`. */
    sessionExpired: () => initialState,
    clearAuthError(state) {
      state.error = null;
      if (state.status === 'failed') {
        state.status = 'idle';
      }
    },
  },
  extraReducers: builder => {
    builder
      .addCase(login.pending, state => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.status = 'idle';
        state.isAuthenticated = true;
        state.userEmail = action.payload.email;
      })
      .addCase(login.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload ?? strings.auth.loginFailed;
      });
  },
});

export const { signedOut, sessionExpired, clearAuthError } = authSlice.actions;
export default authSlice.reducer;
