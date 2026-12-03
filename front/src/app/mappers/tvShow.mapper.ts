import { MediaDetails } from '../models/media.model';
import { TvShowDetails } from '../models/tvShow.model';
import { getImageUrl } from './tmdb-image';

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
    genres: tvShow.genres.map((genre) => genre.name),
  };
}
