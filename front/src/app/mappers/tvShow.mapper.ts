import { MediaDetails } from '../models/movies-tv-book/media.model';
import { Genre } from '../models/movies-tv-book/genre.model';
import { TvShowDetails, TvShow } from '../models/movies-tv-book/tvShow.model';
import { getImageKind, getImageUrl } from '../utils/tmdb-image';
import { getGenreNames } from '../utils/tmdb-genre';

function getAuthor(tvShow: TvShowDetails): MediaDetails['author'] {
  const authors = tvShow.created_by.map((author) => author.name);

  if (authors.length === 0) {
    return null;
  }
  return { name: authors, type: 'Créateur·rice' };
}

function getDuration(tvShow: TvShowDetails): MediaDetails['duration'] {
  if (!tvShow.number_of_seasons) {
    return null;
  }
  return { duration: tvShow.number_of_seasons, type: 'saison(s)' };
}

export function toTvShowMediaDetails(tvShow: TvShowDetails): MediaDetails {
  return {
    id: tvShow.id.toString(),
    mediaType: 'tv',
    title: tvShow.name,
    author: getAuthor(tvShow),
    releaseDate: tvShow.first_air_date,
    duration: getDuration(tvShow),
    description: tvShow.overview,
    providerUrl: tvShow['watch/providers'].results.FR?.link ?? null,
    casting: tvShow.credits.cast.map((member) => member.name).slice(0, 3),
    rating: tvShow.vote_average,
    imageUrl: getImageUrl(tvShow),
    imageKind: getImageKind(tvShow),
    genres: tvShow.genres.map((genre) => genre.name),
    bookInfo: null,
  };
}
export function toTvShowCards(tvShow: TvShow, genres: Genre[]): MediaDetails {
  return {
    id: tvShow.id.toString(),
    mediaType: 'tv',
    title: tvShow.name,
    author: null,
    releaseDate: tvShow.first_air_date ?? null,
    duration: null,
    description: tvShow.overview,
    providerUrl: null,
    casting: null,
    rating: tvShow.vote_average,
    imageUrl: getImageUrl(tvShow),
    imageKind: getImageKind(tvShow),
    genres: getGenreNames(tvShow.genre_ids, genres),
    bookInfo: null,
  };
}
