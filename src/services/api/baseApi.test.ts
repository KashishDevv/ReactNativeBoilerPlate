import { configureStore } from '@reduxjs/toolkit';
import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';

/** Fast Refresh keeps the first `baseApi`; editing `tagTypes` must still work. */
it('registers new tag types on an instance kept across Fast Refresh', async () => {
  const stale = createApi({
    reducerPath: 'api',
    baseQuery: fakeBaseQuery(),
    tagTypes: ['Users'],
    endpoints: () => ({}),
  });
  (globalThis as { __RN_BASE_API__?: unknown }).__RN_BASE_API__ = stale;
  const consoleError = jest.spyOn(console, 'error').mockImplementation(() => undefined);

  const { baseApi } = require('./baseApi') as typeof import('./baseApi');
  expect(baseApi).toBe(stale);

  const api = baseApi.injectEndpoints({
    endpoints: build => ({
      probe: build.query<null, void>({
        queryFn: () => ({ data: null }),
        providesTags: ['Me'],
      }),
    }),
  });
  const store = configureStore({
    reducer: { [api.reducerPath]: api.reducer },
    middleware: getDefault => getDefault().concat(api.middleware),
  });
  await store.dispatch(api.endpoints.probe.initiate());

  expect(consoleError).not.toHaveBeenCalled();
  store.dispatch(api.util.resetApiState());
});
