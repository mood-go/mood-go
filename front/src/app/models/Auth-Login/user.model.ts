import * as z from 'zod';

export const UserSchema = z.object({
  id: z.number(),
  email: z.string(),
  username: z.string(),
});

export type User = z.infer<typeof UserSchema>;
