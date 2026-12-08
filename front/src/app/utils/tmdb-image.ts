import { environment } from '../../environments/environment';

export type ImageKind = 'backdrop' | 'poster' | 'fallback';
type TmdbMedia = { poster_path: string | null; backdrop_path: string | null };
const FALLBACK_IMAGE_URL = '/assets/images/icon/no-asset.svg';

export function getImageKind(media: TmdbMedia): ImageKind {
  if (media.backdrop_path) {
    return 'backdrop';
  }
  if (media.poster_path) {
    return 'poster';
  }
  return 'fallback';
}

export function getImageUrl(media: TmdbMedia): string {
  if (media.backdrop_path) {
    return `${environment.tmdbBaseImageUrl}${media.backdrop_path}`;
  }
  if (media.poster_path) {
    return `${environment.tmdbBaseImageUrl}${media.poster_path}`;
  }
  return FALLBACK_IMAGE_URL;
}
