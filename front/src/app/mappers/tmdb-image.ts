import { environment } from '../../environments/environment';

const FALLBACK_IMAGE_URL = '/assets/images/icon/no-assset.svg';

type TmdbMedia = { poster_path: string | null; backdrop_path: string | null };

export function getImageUrl(media: TmdbMedia): string {
  if (media.backdrop_path) {
    return `${environment.tmdbBaseImageUrl}${media.backdrop_path}`;
  }
  if (media.poster_path) {
    return `${environment.tmdbBaseImageUrl}${media.poster_path}`;
  }
  return FALLBACK_IMAGE_URL;
}
