import * as z from 'zod';

export const UserSchema = z.object({
  id: z.number(),
  email: z.string(),
  username: z.string(),
  password: z.string(),
});

export type User = z.infer<typeof UserSchema>;

export const LoginSchema = z.object({
  email: z.string(),
  password: z.string(),
});

export type LoginModel = z.infer<typeof LoginSchema>;
