export type Activity = 'tv' | 'movie' | 'book';
export type SortBy =
  | 'popularity.asc'
  | 'popularity.desc'
  | 'vote_average.asc'
  | 'vote_average.desc'
  | 'vote_count.asc'
  | 'vote_count.desc'
  // Séries uniquement
  | 'name.asc'
  | 'name.desc'
  | 'first_air_date.asc'
  | 'first_air_date.desc'
  // Films uniquement
  | 'title.asc'
  | 'title.desc'
  | 'primary_release_date.asc'
  | 'primary_release_date.desc';

export type Filter = {
  activity: Activity;
  sortBy: SortBy;
  pageNumber: number;
  typeGenre: number[];
};
export const filterDefault: Filter = {
  activity: 'tv',
  sortBy: 'popularity.desc',
  pageNumber: 1,
  typeGenre: [],
};
