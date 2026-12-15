import * as z from 'zod';

export const GroupSchema = z.object({
  users_group_id: z.number(),
  name: z.string().min(2).max(50),
  color: z.enum(['BLUE', 'RED', 'YELLOW', 'GREEN', 'WHITE', 'GREY']),
  description: z.string().max(255),
  membersCount: z.number(),
  createdAt: z.date(),
  deleted_at: z.date().optional(),
  updated_at: z.date().optional(),
});

export type Group = z.infer<typeof GroupSchema>;
