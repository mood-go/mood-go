import * as z from 'zod';

export const GroupSchema = z.object({
  id: z.number(),
  name: z.string(),
  membersCount: z.number(),
  createdAt: z.string(),
  avatarColor: z.string(),
});

export type Group = z.infer<typeof GroupSchema>;
