import * as z from 'zod';

export const PersonSchema = z.object({
  id: z.number(),
  name: z.string(),
});
export type Person = z.infer<typeof PersonSchema>;

export const PersonResponseSchema = z.object({
  results: z.array(PersonSchema),
});
export type PersonResponse = z.infer<typeof PersonResponseSchema>;
