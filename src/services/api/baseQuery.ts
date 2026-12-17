import {
  fetchBaseQuery,
  type BaseQueryApi,
  type BaseQueryFn,
  type FetchArgs,
  type FetchBaseQueryError,
} from '@reduxjs/toolkit/query/react';
import { appConfig } from '@/config/appConfig';
import {
  getAccessToken,
  getRefreshToken,
  setTokens,
} from '@/services/secureStorage';
import { logger } from '@/services/logger';
import { tokenPairSchema } from '@/types/auth';
import { normalizeError } from './normalizeError';
import type { NormalizedApiError } from '@/types/api';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: appConfig.apiBaseUrl,
  timeout: appConfig.requestTimeoutMs,
  prepareHeaders: headers => {
    headers.set('Accept', 'application/json');
    return headers;
  },
});

/** `unavailable` = could not reach the server, so the session may still be valid. */
type RefreshResult = 'refreshed' | 'rejected' | 'unavailable';

let refreshPromise: Promise<RefreshResult> | null = null;

async function refreshTokens(api: BaseQueryApi): Promise<RefreshResult> {
  try {
    const refreshToken = await getRefreshToken();
    if (!refreshToken) {
      return 'rejected';
    }
    // Detached signal: other requests share this refresh, so cancelling the
    // request that started it must not cancel it for everyone.
    const result = await rawBaseQuery(
      {
        url: '/auth/refresh',
        method: 'POST',
        body: { refreshToken, expiresInMins: appConfig.auth.accessTokenMinutes },
      },
      { ...api, signal: new AbortController().signal },
      {},
    );
    if (result.error) {
      const { status } = result.error;
      return typeof status === 'number' && status >= 400 && status < 500 && status !== 429
        ? 'rejected'
        : 'unavailable';
    }
    const tokens = tokenPairSchema.safeParse(result.data);
    if (!tokens.success) {
      return 'unavailable';
    }
    // Signed out (or signed in as someone else) while refreshing: drop these.
    if ((await getRefreshToken()) !== refreshToken) {
      return 'unavailable';
    }
    await setTokens(tokens.data);
    return 'refreshed';
  } catch (error) {
    logger.error('auth:refresh', error);
    return 'unavailable';
  }
}

async function readAccessToken(): Promise<string | null> {
  try {
    return await getAccessToken();
  } catch (error) {
    logger.error('auth:readToken', error);
    return null;
  }
}

function withToken(args: string | FetchArgs, token: string | null): FetchArgs {
  const request = typeof args === 'string' ? { url: args } : args;
  if (!token) {
    return request;
  }
  return {
    ...request,
    headers: { ...request.headers, Authorization: `Bearer ${token}` },
  };
}

type ExtraOptions = {
  /** Public endpoints (sign-in) send no token and never trigger a refresh. */
  skipAuth?: boolean;
};

export const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  NormalizedApiError,
  ExtraOptions
> = async (args, api, extraOptions) => {
  const skipAuth = extraOptions?.skipAuth ?? false;
  const token = skipAuth ? null : await readAccessToken();
  let result = await rawBaseQuery(withToken(args, token), api, {});

  if (!skipAuth && result.error?.status === 401) {
    const current = await readAccessToken();
    let outcome: RefreshResult = 'refreshed';
    // Another request may already have refreshed since this one was sent.
    if (!current || current === token) {
      refreshPromise ??= refreshTokens(api).finally(() => {
        refreshPromise = null;
      });
      outcome = await refreshPromise;
    }
    if (outcome === 'refreshed') {
      result = await rawBaseQuery(
        withToken(args, await readAccessToken()),
        api,
        {},
      );
    }
    if (outcome === 'unavailable') {
      return { error: normalizeError({ status: 'FETCH_ERROR' }) };
    }
    if (result.error?.status === 401) {
      api.dispatch({ type: 'auth/sessionExpired' });
    }
  }

  if (result.error) {
    return { error: normalizeError(result.error as FetchBaseQueryError) };
  }

  return { data: result.data };
};
