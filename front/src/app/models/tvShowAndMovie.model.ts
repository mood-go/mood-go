export type TvShowAndMovie = {
  adult: boolean;
  backdrop_path: string;
  id: string;
  name: string;
  original_language: string;
  original_name: string;
  overview: string;
  poster_path: string;
  media_type: string;
  genre_ids: string[];
  popularity: number;
  first_air_date: string;
  vote_average: number;
  vote_count: number;
  origin_country: string[];
};

export type TvShowAndMovieResponse = {
  page: number;
  results: TvShowAndMovie[];
  total_pages: number;
  total_results: number;
};
