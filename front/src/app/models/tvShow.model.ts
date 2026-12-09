import {
  CastMember,
  Company,
  Genre,
  isCastMember,
  isWatchProvider,
  ProductionCountry,
  SpokenLanguage,
  WatchProviders,
} from './movieAndTvShow.model';

export type TvShow = {
  softcore: boolean;
  adult: boolean;
  backdrop_path: string | null;
  id: number;
  name: string;
  original_language: string;
  original_name: string;
  overview: string;
  poster_path: string | null;
  media_type: 'tv';
  genre_ids: number[];
  popularity: number;
  first_air_date: string;
  vote_average: number;
  vote_count: number;
  origin_country: string[];
};

export type TvShowResponse = {
  page: number;
  results: TvShow[];
  total_pages: number;
  total_results: number;
};

export type Creator = {
  id: number;
  credit_id: string;
  name: string;
  original_name: string;
  gender: number;
  profile_path: string | null;
};

export type Episode = {
  id: number;
  name: string;
  overview: string;
  vote_average: number;
  vote_count: number;
  air_date: string | null;
  episode_number: number;
  episode_type: string;
  production_code: string;
  runtime: number | null;
  season_number: number;
  show_id: number;
  still_path: string | null;
};

export type Season = {
  air_date: string | null;
  episode_count: number;
  id: number;
  name: string;
  overview: string;
  poster_path: string | null;
  season_number: number;
  vote_average: number;
};

export type TvShowStatus =
  'Returning Series' | 'Planned' | 'In Production' | 'Ended' | 'Canceled' | 'Pilot';

export type TvShowType =
  'Documentary' | 'News' | 'Miniseries' | 'Reality' | 'Scripted' | 'Talk Show' | 'Video';

export type TvShowCredits = {
  cast: CastMember[];
};

export type TvShowDetails = {
  adult: boolean;
  backdrop_path: string | null;
  created_by: Creator[];
  episode_run_time: number[];
  first_air_date: string;
  genres: Genre[];
  homepage: string;
  id: number;
  in_production: boolean;
  languages: string[];
  last_air_date: string | null;
  last_episode_to_air: Episode | null;
  name: string;
  next_episode_to_air: Episode | null;
  networks: Company[];
  number_of_episodes: number;
  number_of_seasons: number;
  origin_country: string[];
  original_language: string;
  original_name: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  production_companies: Company[];
  production_countries: ProductionCountry[];
  seasons: Season[];
  softcore: boolean;
  spoken_languages: SpokenLanguage[];
  status: TvShowStatus;
  tagline: string;
  type: TvShowType;
  vote_average: number;
  vote_count: number;
  credits: TvShowCredits;
  'watch/providers': WatchProviders;
};

function isCreator(value: unknown): value is Creator {
  return (
    typeof value === 'object' && value !== null && 'name' in value && typeof value.name === 'string'
  );
}

function isTvShowCredits(value: unknown): value is TvShowCredits {
  return (
    typeof value === 'object' &&
    value !== null &&
    'cast' in value &&
    Array.isArray(value.cast) &&
    value.cast.every(isCastMember)
  );
}

export function isTvShowDetails(value: unknown): value is TvShowDetails {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'number' &&
    'name' in value &&
    typeof value.name === 'string' &&
    'created_by' in value &&
    Array.isArray(value.created_by) &&
    value.created_by.every(isCreator) &&
    'credits' in value &&
    isTvShowCredits(value.credits) &&
    'watch/providers' in value &&
    isWatchProvider(value['watch/providers'])
  );
}
function isTvShow(value: unknown): value is TvShow {
  return (
    typeof value === 'object' &&
    value !== null &&
    'id' in value &&
    typeof value.id === 'number' &&
    'name' in value &&
    typeof value.name === 'string' &&
    'first_air_date' in value &&
    typeof value.first_air_date === 'string' &&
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

export function isTvShowResponse(value: unknown): value is TvShowResponse {
  return (
    typeof value === 'object' &&
    value !== null &&
    'page' in value &&
    typeof value.page === 'number' &&
    'results' in value &&
    Array.isArray(value.results) &&
    value.results.every(isTvShow) &&
    'total_pages' in value &&
    typeof value.total_pages === 'number' &&
    'total_results' in value &&
    typeof value.total_results === 'number'
  );
}
