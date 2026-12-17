import { createApi } from '@reduxjs/toolkit/query/react';
import { logger } from '@/services/logger';
import { baseQueryWithReauth } from './baseQuery';
import { normalizeError } from './normalizeError';

export const tagTypes = ['User', 'Users', 'Me'] as const;

function createBaseApi() {
  return createApi({
    reducerPath: 'api',
    baseQuery: baseQueryWithReauth,
    tagTypes: [...tagTypes],
    refetchOnReconnect: true,
    // Malformed payloads become a normal, retryable error for the UI.
    catchSchemaFailure: (error, info) => {
      logger.error(`schema:${info.endpoint}`, error);
      return normalizeError({ status: 'PARSING_ERROR' });
    },
    endpoints: () => ({}),
  });
}

type BaseApi = ReturnType<typeof createBaseApi>;

/**
 * Keep a single baseApi across Fast Refresh so injectEndpoints / hooks
 * stay attached to the same API instance as the Redux store.
 */
function getBaseApi(): BaseApi {
  if (__DEV__) {
    const globalRef = globalThis as typeof globalThis & {
      __RN_BASE_API__?: BaseApi;
    };
    if (!globalRef.__RN_BASE_API__) {
      globalRef.__RN_BASE_API__ = createBaseApi();
    } else {
      // The kept instance predates this edit; register tags added since.
      globalRef.__RN_BASE_API__.enhanceEndpoints({ addTagTypes: tagTypes });
    }
    return globalRef.__RN_BASE_API__;
  }
  return createBaseApi();
}

export const baseApi = getBaseApi();
