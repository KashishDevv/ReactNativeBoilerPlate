import { z } from 'zod';

export const tokenPairSchema = z.object({
  accessToken: z.string().min(1),
  refreshToken: z.string().min(1),
});

export const loginResponseSchema = tokenPairSchema.extend({
  email: z.string(),
});

export type LoginResponse = z.infer<typeof loginResponseSchema>;

export type LoginRequest = {
  username: string;
  password: string;
};
