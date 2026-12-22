import { MediaDetails } from '../models/movies-tv-book/media.model';
import { MovieDetails } from '../models/movies-tv-book/movie.model';
import { Genre } from '../models/movies-tv-book/genre.model';
import { getImageKind, getImageUrl } from '../utils/tmdb-image';
import { Movie } from '../models/movies-tv-book/movie.model';
import { getGenreNames } from '../utils/tmdb-genre';

function getAuthor(movie: MovieDetails): MediaDetails['author'] {
  const directors = movie.credits.crew
    .filter((member) => member.job === 'Director')
    .map((director) => director.name);

  if (directors.length === 0) {
    return null;
  }
  return { name: directors, type: 'Réalisateur·rice' };
}

function getDuration(movie: MovieDetails): MediaDetails['duration'] {
  if (!movie.runtime) {
    return null;
  }
  return { duration: movie.runtime, type: 'min' };
}

export function toMovieMediaDetails(movie: MovieDetails): MediaDetails {
  return {
    id: movie.id.toString(),
    mediaType: 'movie',
    title: movie.title,
    author: getAuthor(movie),
    releaseDate: movie.release_date,
    duration: getDuration(movie),
    description: movie.overview,
    providerUrl: movie['watch/providers'].results.FR?.link ?? null,
    casting: movie.credits.cast.map((member) => member.name).slice(0, 3),
    rating: movie.vote_average,
    imageUrl: getImageUrl(movie),
    imageKind: getImageKind(movie),
    genres: movie.genres.map((genre) => genre.name),
    bookInfo: null,
  };
}
export function toMovieCards(movie: Movie, genres: Genre[]): MediaDetails {
  return {
    id: movie.id.toString(),
    mediaType: 'movie',
    title: movie.title,
    author: null,
    releaseDate: movie.release_date ?? null,
    duration: null,
    description: movie.overview,
    providerUrl: null,
    casting: null,
    rating: movie.vote_average,
    imageUrl: getImageUrl(movie),
    imageKind: getImageKind(movie),
    genres: getGenreNames(movie.genre_ids, genres),
    bookInfo: null,
  };
}
