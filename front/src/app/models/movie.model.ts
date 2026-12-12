import * as z from 'zod';
import {
  CastMemberSchema,
  CompanySchema,
  GenreSchema,
  ProductionCountrySchema,
  SpokenLanguageSchema,
  WatchProvidersSchema,
} from './movieAndTvShow.model';

export const MovieSchema = z.object({
  adult: z.boolean(),
  backdrop_path: z.string().nullable(),
  id: z.number(),
  title: z.string(),
  original_language: z.string(),
  original_title: z.string(),
  overview: z.string(),
  poster_path: z.string().nullable(),
  genre_ids: z.array(z.number()),
  popularity: z.number(),
  release_date: z.string().optional(),
  video: z.boolean(),
  vote_average: z.number(),
  vote_count: z.number(),
});
export type Movie = z.infer<typeof MovieSchema>;

export const MovieResponseSchema = z.object({
  page: z.number(),
  results: z.array(MovieSchema),
  total_pages: z.number(),
  total_results: z.number(),
});
export type MovieResponse = z.infer<typeof MovieResponseSchema>;

export const CollectionSchema = z.object({
  id: z.number(),
  name: z.string(),
  poster_path: z.string().nullable(),
  backdrop_path: z.string().nullable(),
});
export type Collection = z.infer<typeof CollectionSchema>;

export const MovieStatusSchema = z.enum([
  'Rumored',
  'Planned',
  'In Production',
  'Post Production',
  'Released',
  'Canceled',
]);
export type MovieStatus = z.infer<typeof MovieStatusSchema>;

export const CreditsSchema = z.object({
  crew: z.array(
    z.object({
      name: z.string(),
      job: z.string(),
    }),
  ),
  cast: z.array(CastMemberSchema),
});
export type Credits = z.infer<typeof CreditsSchema>;

export const MovieDetailsSchema = z.object({
  adult: z.boolean(),
  backdrop_path: z.string().nullable(),
  belongs_to_collection: CollectionSchema.nullable(),
  budget: z.number(),
  genres: z.array(GenreSchema),
  homepage: z.string().nullable(),
  id: z.number(),
  imdb_id: z.string().nullable(),
  origin_country: z.array(z.string()),
  original_language: z.string(),
  original_title: z.string(),
  overview: z.string(),
  popularity: z.number(),
  poster_path: z.string().nullable(),
  production_companies: z.array(CompanySchema),
  production_countries: z.array(ProductionCountrySchema),
  release_date: z.string(),
  revenue: z.number(),
  runtime: z.number().nullable(),
  spoken_languages: z.array(SpokenLanguageSchema),
  status: MovieStatusSchema,
  tagline: z.string().nullable(),
  title: z.string(),
  video: z.boolean(),
  vote_average: z.number(),
  vote_count: z.number(),
  credits: CreditsSchema,
  'watch/providers': WatchProvidersSchema,
});
export type MovieDetails = z.infer<typeof MovieDetailsSchema>;
