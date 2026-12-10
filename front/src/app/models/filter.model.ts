import * as z from 'zod';

export const ActivitySchema = z.enum(['tv', 'movie', 'book']);
export type Activity = z.infer<typeof ActivitySchema>;

export const SortBySchema = z.enum([
  'first_air_date.asc',
  'first_air_date.desc',
  'name.asc',
  'name.desc',
  'original_name.asc',
  'original_name.desc',
  'popularity.asc',
  'popularity.desc',
  'vote_average.asc',
  'vote_average.desc',
  'vote_count.asc',
  'vote_count.desc',
]);
export type SortBy = z.infer<typeof SortBySchema>;

export const FilterSchema = z.object({
  activity: ActivitySchema,
  sortBy: SortBySchema,
  pageNumber: z.number(),
  typeGenre: z.array(z.number()),
});
export type Filter = z.infer<typeof FilterSchema>;

export const filterDefault: Filter = {
  activity: 'tv',
  sortBy: 'popularity.desc',
  pageNumber: 1,
  typeGenre: [],
};
