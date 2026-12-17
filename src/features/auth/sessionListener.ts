import { createListenerMiddleware } from '@reduxjs/toolkit';
import { strings } from '@/constants/strings';
import { showToast } from '@/features/ui/uiSlice';
import { baseApi } from '@/services/api/baseApi';
import { logger } from '@/services/logger';
import { clearTokens } from '@/services/secureStorage';
import { sessionExpired } from './authSlice';

export const sessionListener = createListenerMiddleware();

sessionListener.startListening({
  actionCreator: sessionExpired,
  effect: async (_, { dispatch, getOriginalState }) => {
    const { auth } = getOriginalState() as {
      auth: { isAuthenticated: boolean };
    };
    // Several requests can fail together; only the first one ends the session.
    if (!auth.isAuthenticated) {
      return;
    }
    dispatch(showToast({ message: strings.auth.sessionExpired, tone: 'error' }));
    try {
      await clearTokens();
    } catch (error) {
      logger.error('auth:clearTokens', error);
    }
    dispatch(baseApi.util.resetApiState());
  },
});
