import { Company, Genre, ProductionCountry, SpokenLanguage } from './movieAndTvShow.model';

export type Movie = {
  adult: boolean;
  backdrop_path: string | null;
  id: number;
  title: string;
  original_language: string;
  original_title: string;
  overview: string;
  poster_path: string | null;
  media_type: 'movie';
  genre_ids: number[];
  popularity: number;
  release_date: string;
  softcore: boolean;
  video: boolean;
  vote_average: number;
  vote_count: number;
};

export type MovieResponse = {
  page: number;
  results: Movie[];
  total_pages: number;
  total_results: number;
};

export type Collection = {
  id: number;
  name: string;
  poster_path: string | null;
  backdrop_path: string | null;
};

export type MovieStatus =
  'Rumored' | 'Planned' | 'In Production' | 'Post Production' | 'Released' | 'Canceled';

export type Credits = {
  crew: {
    name: string;
    job: string;
  }[];
  cast: {
    name: string;
  }[];
};

export type WatchProviders = {
  results: {
    FR?: {
      link: string;
    };
  };
};

export type MovieDetails = {
  adult: boolean;
  backdrop_path: string | null;
  belongs_to_collection: Collection | null;
  budget: number;
  genres: Genre[];
  homepage: string;
  id: number;
  imdb_id: string | null;
  origin_country: string[];
  original_language: string;
  original_title: string;
  overview: string;
  popularity: number;
  poster_path: string | null;
  production_companies: Company[];
  production_countries: ProductionCountry[];
  release_date: string;
  revenue: number;
  runtime: number;
  softcore: boolean;
  spoken_languages: SpokenLanguage[];
  status: MovieStatus;
  tagline: string;
  title: string;
  video: boolean;
  vote_average: number;
  vote_count: number;
  credits: Credits;
  'watch/providers': WatchProviders;
};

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

function isCastMember(value: unknown): value is Credits['cast'][number] {
  return (
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    typeof value.name === 'string'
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

function isWatchProvider(value: unknown): value is WatchProviders {
  return (
    typeof value === 'object' &&
    value !== null &&
    'results' in value &&
    typeof value.results === 'object' &&
    value.results !== null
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
