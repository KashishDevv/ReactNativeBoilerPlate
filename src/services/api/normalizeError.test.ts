import { normalizeError } from './normalizeError';

describe('normalizeError', () => {
  it('maps 401 to a sign-in message without the response body', () => {
    const result = normalizeError({
      status: 401,
      data: { message: 'jwt expired', stack: 'Error: jwt\n at secret' },
    });

    expect(result.status).toBe(401);
    expect(result.message).toBe('Please sign in again');
    expect(result).not.toHaveProperty('details');
    expect(result.message).not.toContain('jwt');
  });

  it('maps 500 to a server message', () => {
    expect(normalizeError({ status: 500, data: { message: 'SQL error' } })).toEqual({
      status: 500,
      message: 'Server error — try again later',
    });
  });

  it('maps network failures to a safe string', () => {
    expect(
      normalizeError({ status: 'FETCH_ERROR', error: 'TypeError: Network request failed' }),
    ).toEqual({
      status: 'NETWORK',
      message: 'Network unavailable',
    });
  });

  it('maps timeouts without echoing the transport error', () => {
    const result = normalizeError({
      status: 'TIMEOUT_ERROR',
      error: 'Aborted stack\n at fetch',
    });
    expect(result.status).toBe('TIMEOUT');
    expect(result.message).toBe('Request timed out');
  });
});
