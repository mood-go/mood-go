import { Genre } from '../models/movies-tv-book/genre.model';

export function getGenreNames(genreIds: number[], genres: Genre[]): string[] {
  return genres.filter((el) => genreIds.includes(el.id)).map((el) => el.name);
}
