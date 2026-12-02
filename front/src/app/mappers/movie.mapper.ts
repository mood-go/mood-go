import { environment } from '../../environments/environment';
import { MediaDetails } from '../models/media.model';
import { MovieDetails } from '../models/movie.model';

const FALLBACK_IMAGE_URL = '/assets/images/icon/no-assset.svg';

function getImageUrl(movie: MovieDetails): string {
  if (movie.poster_path) {
    return `${environment.tmdbaseImageUrl}${movie.poster_path}`;
  }
  if (movie.backdrop_path) {
    return `${environment.tmdbaseImageUrl}${movie.backdrop_path}`;
  }
  return FALLBACK_IMAGE_URL;
}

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
    genres: movie.genres.map((genre) => genre.name),
  };
}
