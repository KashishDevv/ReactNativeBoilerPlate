import type { NormalizedApiError } from '@/types/api';

type FetchErrorLike = {
  status?: number | string;
  error?: string | { message?: string };
};

/**
 * Maps transport failures to safe copy. Server payloads and stack traces
 * stay out of the object returned to the UI.
 */
export function normalizeError(error: unknown): NormalizedApiError {
  if (!error || typeof error !== 'object') {
    return { status: 'UNKNOWN', message: defaultMessageForStatus('UNKNOWN') };
  }

  const err = error as FetchErrorLike;
  const raw =
    typeof err.error === 'string' ? err.error.toLowerCase() : '';

  if (
    err.status === 'FETCH_ERROR' ||
    err.status === 'TIMEOUT_ERROR' ||
    (err.status === undefined && raw.length > 0)
  ) {
    if (
      err.status === 'TIMEOUT_ERROR' ||
      raw.includes('timeout') ||
      raw.includes('aborted')
    ) {
      return { status: 'TIMEOUT', message: 'Request timed out' };
    }
    if (
      err.status === 'FETCH_ERROR' ||
      raw.includes('network') ||
      raw.includes('failed to fetch')
    ) {
      return { status: 'NETWORK', message: 'Network unavailable' };
    }
  }

  if (err.status === 'PARSING_ERROR') {
    return { status: 'PARSE', message: defaultMessageForStatus('PARSE') };
  }

  const status = typeof err.status === 'number' ? err.status : 'UNKNOWN';
  return {
    status,
    message: defaultMessageForStatus(status),
  };
}

function defaultMessageForStatus(status: number | string): string {
  switch (status) {
    case 401:
      return 'Please sign in again';
    case 403:
      return 'You don’t have access';
    case 404:
      return 'Not found';
    case 422:
      return 'Validation failed';
    case 'PARSE':
      return 'We got an unexpected response — try again';
    case 429:
      return 'Too many requests — try again shortly';
    default:
      if (typeof status === 'number' && status >= 500) {
        return 'Server error — try again later';
      }
      return 'Something went wrong';
  }
}

/** Narrows RTK Query's `NormalizedApiError | SerializedError` for the UI. */
export function toApiError(error: unknown): NormalizedApiError {
  if (
    error &&
    typeof error === 'object' &&
    'status' in error &&
    'message' in error &&
    typeof error.message === 'string'
  ) {
    return error as NormalizedApiError;
  }
  return normalizeError(error);
}
