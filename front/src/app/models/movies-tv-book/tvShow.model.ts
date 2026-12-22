import * as z from 'zod';
import {
  CastMemberSchema,
  CompanySchema,
  GenreSchema,
  ProductionCountrySchema,
  SpokenLanguageSchema,
  WatchProvidersSchema,
} from './movieAndTvShow.model';

export const TvShowSchema = z.object({
  adult: z.boolean(),
  backdrop_path: z.string().nullable(),
  id: z.number(),
  name: z.string(),
  original_language: z.string(),
  original_name: z.string(),
  overview: z.string(),
  poster_path: z.string().nullable(),
  genre_ids: z.array(z.number()),
  popularity: z.number(),
  first_air_date: z.string().optional(),
  vote_average: z.number(),
  vote_count: z.number(),
  origin_country: z.array(z.string()),
});
export type TvShow = z.infer<typeof TvShowSchema>;

export const TvShowResponseSchema = z.object({
  page: z.number(),
  results: z.array(TvShowSchema),
  total_pages: z.number(),
  total_results: z.number(),
});
export type TvShowResponse = z.infer<typeof TvShowResponseSchema>;

export const CreatorSchema = z.object({
  id: z.number(),
  credit_id: z.string(),
  name: z.string(),
  original_name: z.string(),
  gender: z.number(),
  profile_path: z.string().nullable(),
});
export type Creator = z.infer<typeof CreatorSchema>;

export const EpisodeSchema = z.object({
  id: z.number(),
  name: z.string(),
  overview: z.string(),
  vote_average: z.number(),
  vote_count: z.number(),
  air_date: z.string().nullable(),
  episode_number: z.number(),
  episode_type: z.string().optional(),
  production_code: z.string().nullable(),
  runtime: z.number().nullable(),
  season_number: z.number(),
  show_id: z.number(),
  still_path: z.string().nullable(),
});
export type Episode = z.infer<typeof EpisodeSchema>;

export const SeasonSchema = z.object({
  air_date: z.string().nullable(),
  episode_count: z.number(),
  id: z.number(),
  name: z.string(),
  overview: z.string(),
  poster_path: z.string().nullable(),
  season_number: z.number(),
  vote_average: z.number(),
});
export type Season = z.infer<typeof SeasonSchema>;

export const TvShowStatusSchema = z
  .enum(['Returning Series', 'Planned', 'In Production', 'Ended', 'Canceled', 'Pilot'])
  .nullable();
export type TvShowStatus = z.infer<typeof TvShowStatusSchema>;

export const TvShowTypeSchema = z
  .enum(['Documentary', 'News', 'Miniseries', 'Reality', 'Scripted', 'Talk Show', 'Video'])
  .nullable();
export type TvShowType = z.infer<typeof TvShowTypeSchema>;

export const TvShowCreditsSchema = z.object({
  cast: z.array(CastMemberSchema),
});
export type TvShowCredits = z.infer<typeof TvShowCreditsSchema>;

export const TvShowDetailsSchema = z.object({
  adult: z.boolean(),
  backdrop_path: z.string().nullable(),
  created_by: z.array(CreatorSchema),
  episode_run_time: z.array(z.number()),
  first_air_date: z.string().nullable(),
  genres: z.array(GenreSchema),
  homepage: z.string().nullable(),
  id: z.number(),
  in_production: z.boolean(),
  languages: z.array(z.string()),
  last_air_date: z.string().nullable(),
  last_episode_to_air: EpisodeSchema.nullable(),
  name: z.string(),
  next_episode_to_air: EpisodeSchema.nullable(),
  networks: z.array(CompanySchema),
  number_of_episodes: z.number(),
  number_of_seasons: z.number(),
  origin_country: z.array(z.string()),
  original_language: z.string(),
  original_name: z.string(),
  overview: z.string(),
  popularity: z.number(),
  poster_path: z.string().nullable(),
  production_companies: z.array(CompanySchema),
  production_countries: z.array(ProductionCountrySchema),
  seasons: z.array(SeasonSchema),
  spoken_languages: z.array(SpokenLanguageSchema),
  status: TvShowStatusSchema,
  tagline: z.string().nullable(),
  type: TvShowTypeSchema,
  vote_average: z.number(),
  vote_count: z.number(),
  credits: TvShowCreditsSchema,
  'watch/providers': WatchProvidersSchema,
});
export type TvShowDetails = z.infer<typeof TvShowDetailsSchema>;

export const PersonTvCreditsSchema = z.object({
  id: z.number(),
  cast: z.array(TvShowSchema),
});
export type PersonTvCredits = z.infer<typeof PersonTvCreditsSchema>;
