import { z } from 'zod';

/**
 * Only fields the UI shows. The API also returns credentials and financial
 * data; requests pass `select` and these schemas strip anything else, so none
 * of it reaches the store.
 */
export const userSchema = z.object({
  id: z.number(),
  firstName: z.string(),
  lastName: z.string(),
  email: z.string(),
  image: z.string().nullish(),
  phone: z.string().nullish(),
  company: z
    .object({
      name: z.string().nullish(),
      title: z.string().nullish(),
      department: z.string().nullish(),
    })
    .nullish(),
  address: z
    .object({
      city: z.string().nullish(),
      state: z.string().nullish(),
      country: z.string().nullish(),
    })
    .nullish(),
});

export type User = z.infer<typeof userSchema>;

export const usersListSchema = z.object({
  users: z.array(userSchema),
  total: z.number(),
  skip: z.number(),
  limit: z.number(),
});

export type UsersListResponse = z.infer<typeof usersListSchema>;
