export type Activity = 'tv' | 'movie' | 'book';
export type SortBy =
  | 'first_air_date.asc'
  | 'first_air_date.desc'
  | 'name.asc'
  | 'name.desc'
  | 'original_name.asc'
  | 'original_name.desc'
  | 'popularity.asc'
  | 'popularity.desc'
  | 'vote_average.asc'
  | 'vote_average.desc'
  | 'vote_count.asc'
  | 'vote_count.desc';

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
