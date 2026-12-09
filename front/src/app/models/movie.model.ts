import * as z from 'zod';
import {
  CastMemberSchema,
  CompanySchema,
  GenreSchema,
  isCastMember,
  isWatchProvider,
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
  media_type: z.literal('movie'),
  genre_ids: z.array(z.number()),
  popularity: z.number(),
  release_date: z.string(),
  softcore: z.boolean(),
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
  homepage: z.string(),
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
  runtime: z.number(),
  softcore: z.boolean(),
  spoken_languages: z.array(SpokenLanguageSchema),
  status: MovieStatusSchema,
  tagline: z.string(),
  title: z.string(),
  video: z.boolean(),
  vote_average: z.number(),
  vote_count: z.number(),
  credits: CreditsSchema,
  'watch/providers': WatchProvidersSchema,
});
export type MovieDetails = z.infer<typeof MovieDetailsSchema>;

function isCrewMember(value: unknown): value is Credits['crew'][number] {
  return (
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    typeof value.name === 'string' &&
    'job' in value &&
    typeof value.job === 'string'
  );
}

function isCredits(value: unknown): value is Credits {
  return (
    typeof value === 'object' &&
    value !== null &&
    'crew' in value &&
    Array.isArray(value.crew) &&
    value.crew.every(isCrewMember) &&
    'cast' in value &&
    Array.isArray(value.cast) &&
    value.cast.every(isCastMember)
  );
}

export function isMovieDetails(value: unknown): value is MovieDetails {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'number' &&
    'title' in value &&
    typeof value.title === 'string' &&
    'credits' in value &&
    isCredits(value.credits) &&
    'watch/providers' in value &&
    isWatchProvider(value['watch/providers'])
  );
}

function isMovie(value: unknown): value is Movie {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'number' &&
    'title' in value &&
    typeof value.title === 'string' &&
    'release_date' in value &&
    typeof value.release_date === 'string' &&
    'overview' in value &&
    typeof value.overview === 'string' &&
    'vote_average' in value &&
    typeof value.vote_average === 'number' &&
    'genre_ids' in value &&
    Array.isArray(value.genre_ids) &&
    'poster_path' in value &&
    (typeof value.poster_path === 'string' || value.poster_path === null) &&
    'backdrop_path' in value &&
    (typeof value.backdrop_path === 'string' || value.backdrop_path === null)
  );
}

export function isMovieResponse(value: unknown): value is MovieResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    'page' in value &&
    typeof value.page === 'number' &&
    'results' in value &&
    Array.isArray(value.results) &&
    value.results.every(isMovie) &&
    'total_pages' in value &&
    typeof value.total_pages === 'number' &&
    'total_results' in value &&
    typeof value.total_results === 'number'
  );
}
