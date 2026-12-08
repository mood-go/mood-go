import { ImageKind } from '../utils/tmdb-image';

export type MediaDetails = {
  id: string;
  mediaType: 'movie' | 'tv' | 'book';
  title: string;
  author: {
    name: string[];
    type: 'Réalisateur·rice' | 'Créateur·rice' | 'Auteur·e';
  } | null;
  releaseDate: string | null;
  duration: {
    duration: number;
    type: 'min' | 'page(s)' | 'saison(s)';
  } | null;
  description: string | null;
  providerUrl: string | null;
  casting: string[] | null;
  rating: number | null; // rating out of 10
  imageUrl: string | null;
  imageKind: ImageKind;
  genres: string[];
};
