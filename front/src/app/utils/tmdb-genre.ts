import { Genre } from '../models/genre.model';

export function getGenreNames(genreIds: number[], genres: Genre[]): string[] {
  return genres.filter((el) => genreIds.includes(el.id)).map((el) => el.name);
}
