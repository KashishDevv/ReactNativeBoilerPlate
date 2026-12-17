import { baseApi } from '@/services/api/baseApi';
import {
  usersListSchema,
  userSchema,
  type User,
  type UsersListResponse,
} from '@/types/user';

const LIST_FIELDS = 'firstName,lastName,email,image,company';
const DETAIL_FIELDS = `${LIST_FIELDS},phone,address`;

type UsersArgs = { limit: number; skip: number; q?: string };

export const usersApi = baseApi.injectEndpoints({
  // Fast Refresh re-runs this module; allow re-injecting the same endpoints.
  overrideExisting: true,
  endpoints: build => ({
    getUsers: build.query<UsersListResponse, UsersArgs>({
      query: ({ limit, skip, q }) => ({
        url: q ? '/users/search' : '/users',
        params: {
          ...(q ? { q } : {}),
          limit,
          skip,
          sortBy: 'lastName',
          order: 'asc',
          select: LIST_FIELDS,
        },
      }),
      responseSchema: usersListSchema,
      providesTags: [{ type: 'Users', id: 'LIST' }],
      // One cache entry per search; pages merge into it.
      serializeQueryArgs: ({ endpointName, queryArgs }) =>
        `${endpointName}-${queryArgs.q ?? ''}-${queryArgs.limit}`,
      merge: (cache, page, { arg }) => {
        if (arg.skip === 0) {
          return page;
        }
        const seen = new Set(cache.users.map(u => u.id));
        return {
          ...page,
          users: [...cache.users, ...page.users.filter(u => !seen.has(u.id))],
        };
      },
      forceRefetch: ({ currentArg, previousArg }) =>
        currentArg?.skip !== previousArg?.skip,
    }),
    getUserById: build.query<User, number>({
      query: id => ({ url: `/users/${id}`, params: { select: DETAIL_FIELDS } }),
      responseSchema: userSchema,
      providesTags: (_r, _e, id) => [{ type: 'User', id }],
    }),
  }),
});

export const { useGetUsersQuery, useGetUserByIdQuery } = usersApi;
