import { clearTokens, getAccessToken } from '@/services/secureStorage';
import { signedOut } from './authSlice';
import type { AppDispatch, RootState } from '@/app/store';

/**
 * Align the persisted auth flag with Keychain tokens after rehydrate.
 * iOS keeps Keychain items across reinstalls, so tokens without a session flag
 * are leftovers — clear them rather than signing someone in silently.
 */
export async function bootstrapSession(
  dispatch: AppDispatch,
  getState: () => RootState,
): Promise<void> {
  const token = await getAccessToken();
  const { isAuthenticated, status } = getState().auth;

  if (token && !isAuthenticated && status !== 'loading') {
    await clearTokens();
  } else if (!token && isAuthenticated) {
    dispatch(signedOut());
  }
}
