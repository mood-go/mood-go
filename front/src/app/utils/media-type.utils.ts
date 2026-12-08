import { Activity } from '../models/filter.model';
export type APIs = {
  init: Activity;
  displayName: string;
  slug: string;
  genreToKeep: { label: string; id: number }[] | null;
};

export const MEDIA_TYPE_SLUG: Record<Activity, APIs> = {
  tv: {
    init: 'tv',
    slug: 'serie',
    displayName: 'Série',
    genreToKeep: [
      { label: 'Action & Adventure', id: 10759 },
      { label: 'Animation', id: 16 },
      { label: 'Comédie', id: 35 },
      { label: 'Crime', id: 80 },
      { label: 'Documentaire', id: 99 },
      { label: 'Drame', id: 18 },
      { label: 'Familial', id: 10751 },
      { label: 'Mystère', id: 9648 },
      { label: 'Reality', id: 10764 },
      { label: 'Science-Fiction & Fantastique', id: 10765 },
      { label: 'Western', id: 37 },
    ],
  },
  movie: {
    init: 'movie',
    slug: 'film',
    displayName: 'Film',
    genreToKeep: [
      { label: 'Action', id: 28 },
      { label: 'Aventure', id: 12 },
      { label: 'Animation', id: 16 },
      { label: 'Comédie', id: 35 },
      { label: 'Crime', id: 80 },
      { label: 'Documentaire', id: 99 },
      { label: 'Drame', id: 18 },
      { label: 'Familial', id: 10751 },
      { label: 'Fantastique', id: 14 },
      { label: 'Histoire', id: 36 },
      { label: 'Horreur', id: 27 },
      { label: 'Musique', id: 10402 },
      { label: 'Mystère', id: 9648 },
      { label: 'Romance', id: 10749 },
      { label: 'Science-Fiction', id: 878 },
      { label: 'Téléfilm', id: 10770 },
      { label: 'Thriller', id: 53 },
      { label: 'Guerre', id: 10752 },
      { label: 'Western', id: 37 },
    ],
  },
  book: { init: 'book', slug: 'livre', displayName: 'Livre', genreToKeep: null },
};
