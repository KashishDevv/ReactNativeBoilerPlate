import { combineReducers, configureStore } from '@reduxjs/toolkit';
import { strings } from '@/constants/strings';
import uiReducer from '@/features/ui/uiSlice';
import { usersApi } from '@/features/users/usersApi';
import { baseApi } from '@/services/api/baseApi';
import {
  clearTokens,
  getAccessToken,
  getRefreshToken,
  setTokens,
} from '@/services/secureStorage';
import authReducer, { login, logout } from './authSlice';
import { authApi } from './authApi';
import { sessionListener } from './sessionListener';

const json = (status: number, body: unknown) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json' },
  });

const fetchMock = jest.fn<Promise<Response>, [Request]>();
const requestsTo = (path: string) =>
  fetchMock.mock.calls.filter(([r]) => r.url.includes(path)).map(([r]) => r);

const me = { id: 1, firstName: 'Emily', lastName: 'J', email: 'e@x.com' };
const credentials = { username: 'emilys', password: 'emilyspass' };

const reducer = combineReducers({
  auth: authReducer,
  ui: uiReducer,
  [baseApi.reducerPath]: baseApi.reducer,
});

function makeStore(signedIn = false) {
  return configureStore({
    reducer,
    preloadedState: signedIn
      ? {
          auth: {
            isAuthenticated: true,
            userEmail: 'e@x.com',
            status: 'idle' as const,
            error: null,
          },
        }
      : undefined,
    middleware: getDefault =>
      getDefault().prepend(sessionListener.middleware).concat(baseApi.middleware),
  });
}

const flush = () => new Promise<void>(resolve => setTimeout(resolve, 0));

beforeEach(async () => {
  fetchMock.mockReset();
  globalThis.fetch = fetchMock as unknown as typeof fetch;
  await clearTokens();
});

describe('login', () => {
  it('stores tokens in the Keychain and never in Redux', async () => {
    fetchMock.mockResolvedValue(
      json(200, { ...me, accessToken: 'access-1', refreshToken: 'refresh-1' }),
    );
    const store = makeStore();
    await store.dispatch(login(credentials));

    expect(store.getState().auth).toMatchObject({
      isAuthenticated: true,
      userEmail: 'e@x.com',
      error: null,
    });
    expect(await getAccessToken()).toBe('access-1');
    expect(await getRefreshToken()).toBe('refresh-1');
    expect(JSON.stringify(store.getState())).not.toContain('access-1');
    expect(JSON.stringify(store.getState())).not.toContain('emilyspass');
  });

  it.each([
    ['wrong credentials', () => Promise.resolve(json(400, {})), strings.auth.loginInvalid],
    ['a server error', () => Promise.resolve(json(500, {})), 'Server error — try again later'],
    ['no network', () => Promise.reject(new TypeError('Network request failed')), 'Network unavailable'],
    ['a malformed response', () => Promise.resolve(json(200, { ok: true })), 'We got an unexpected response — try again'],
  ])('explains %s', async (_name, respond, message) => {
    jest.spyOn(console, 'warn').mockImplementation(() => undefined);
    fetchMock.mockImplementation(respond);
    const store = makeStore();
    await store.dispatch(login(credentials));

    expect(store.getState().auth).toMatchObject({
      isAuthenticated: false,
      status: 'failed',
      error: message,
    });
  });

  it('ignores a second submit while one is in flight', async () => {
    fetchMock.mockResolvedValue(
      json(200, { ...me, accessToken: 'a', refreshToken: 'r' }),
    );
    const store = makeStore();
    await Promise.all([
      store.dispatch(login(credentials)),
      store.dispatch(login(credentials)),
    ]);
    expect(requestsTo('/auth/login')).toHaveLength(1);
  });
});

describe('expired access token', () => {
  it('refreshes once for concurrent requests, then retries them', async () => {
    await setTokens({ accessToken: 'old', refreshToken: 'refresh-1' });
    fetchMock.mockImplementation(async request => {
      if (request.url.includes('/auth/refresh')) {
        return json(200, { accessToken: 'new', refreshToken: 'refresh-2' });
      }
      return request.headers.get('Authorization') === 'Bearer new'
        ? json(200, me)
        : json(401, {});
    });
    const store = makeStore(true);
    const [a, b] = await Promise.all([
      store.dispatch(authApi.endpoints.getMe.initiate()),
      store.dispatch(usersApi.endpoints.getUserById.initiate(1)),
    ]);

    expect(a.data).toEqual(me);
    expect(b.data).toEqual(me);
    expect(requestsTo('/auth/refresh')).toHaveLength(1);
    expect(await getRefreshToken()).toBe('refresh-2');
    expect(store.getState().auth.isAuthenticated).toBe(true);
  });

  it('ends the session when the refresh token is rejected', async () => {
    await setTokens({ accessToken: 'old', refreshToken: 'bad' });
    fetchMock.mockImplementation(async () => json(401, {}));
    const store = makeStore(true);
    await store.dispatch(authApi.endpoints.getMe.initiate());
    await flush();

    expect(store.getState().auth.isAuthenticated).toBe(false);
    expect(store.getState().ui.toast?.message).toBe(strings.auth.sessionExpired);
    expect(await getAccessToken()).toBeNull();
  });

  it('keeps the session when the refresh only fails to reach the server', async () => {
    await setTokens({ accessToken: 'old', refreshToken: 'refresh-1' });
    fetchMock.mockImplementation(async request => {
      if (request.url.includes('/auth/refresh')) {
        throw new TypeError('Network request failed');
      }
      return json(401, {});
    });
    const store = makeStore(true);
    const result = await store.dispatch(authApi.endpoints.getMe.initiate());

    expect(result.error).toMatchObject({ status: 'NETWORK' });
    expect(store.getState().auth.isAuthenticated).toBe(true);
    expect(await getRefreshToken()).toBe('refresh-1');
  });

  it('does not restore tokens if the user signs out mid-refresh', async () => {
    await setTokens({ accessToken: 'old', refreshToken: 'refresh-1' });
    const store = makeStore(true);
    fetchMock.mockImplementation(async request => {
      if (request.url.includes('/auth/refresh')) {
        await store.dispatch(logout());
        return json(200, { accessToken: 'new', refreshToken: 'refresh-2' });
      }
      return json(401, {});
    });
    await store.dispatch(authApi.endpoints.getMe.initiate());

    expect(await getAccessToken()).toBeNull();
    expect(store.getState().auth.isAuthenticated).toBe(false);
  });
});

it('drops fields the UI does not use from API responses', async () => {
  fetchMock.mockResolvedValue(json(200, { ...me, password: 'hunter2', ssn: '900' }));
  const store = makeStore(true);
  const { data } = await store.dispatch(
    usersApi.endpoints.getUserById.initiate(1),
  );
  expect(data).toEqual(me);
});
