import { appConfig } from '@/config/appConfig';
import { baseApi } from '@/services/api/baseApi';
import {
  loginResponseSchema,
  type LoginRequest,
  type LoginResponse,
} from '@/types/auth';
import { userSchema, type User } from '@/types/user';

export const authApi = baseApi.injectEndpoints({
  overrideExisting: true,
  endpoints: build => ({
    login: build.mutation<LoginResponse, LoginRequest>({
      query: credentials => ({
        url: '/auth/login',
        method: 'POST',
        body: { ...credentials, expiresInMins: appConfig.auth.accessTokenMinutes },
      }),
      extraOptions: { skipAuth: true },
      responseSchema: loginResponseSchema,
    }),
    getMe: build.query<User, void>({
      query: () => '/auth/me',
      responseSchema: userSchema,
      providesTags: ['Me'],
    }),
  }),
});

export const { useGetMeQuery } = authApi;
