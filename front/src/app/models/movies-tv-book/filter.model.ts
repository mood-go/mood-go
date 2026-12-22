import * as z from 'zod';

export const ActivitySchema = z.enum(['tv', 'movie', 'book']);
export type Activity = z.infer<typeof ActivitySchema>;

export const SortBySchema = z.enum([
  // Séries et films
  'popularity.asc',
  'popularity.desc',
  'vote_average.asc',
  'vote_average.desc',
  'vote_count.asc',
  'vote_count.desc',
  // Séries uniquement
  'name.asc',
  'name.desc',
  'first_air_date.asc',
  'first_air_date.desc',
  // Films uniquement
  'title.asc',
  'title.desc',
  'primary_release_date.asc',
  'primary_release_date.desc',
  // Livre uniquement
  'relevance',
  'newest',
]);
export type SortBy = z.infer<typeof SortBySchema>;

export const FilterSchema = z.object({
  activity: ActivitySchema,
  sortBy: SortBySchema,
  pageNumber: z.number(),
  typeGenre: z.array(z.string()),
  year: z.string(),
  person: z.object({ id: z.number(), name: z.string() }).nullable(),
});
export type Filter = z.infer<typeof FilterSchema>;

export const filterDefault: Filter = {
  activity: 'tv',
  sortBy: 'popularity.desc',
  pageNumber: 1,
  typeGenre: [],
  year: '',
  person: null,
};
