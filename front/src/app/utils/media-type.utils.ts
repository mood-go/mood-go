import { Activity, SortBy } from '../models/movies-tv-book/filter.model';
export type APIs = {
  init: Activity;
  displayName: string;
  slug: string;
  genreToKeep: { label: string; id: string }[] | null;
  sortOptions: { label: string; value: SortBy }[] | null;
};

export const MEDIA_TYPE_SLUG: Record<Activity, APIs> = {
  tv: {
    init: 'tv',
    slug: 'serie',
    displayName: 'Séries',
    genreToKeep: [
      { label: 'Action & Adventure', id: '10759' },
      { label: 'Animation', id: '16' },
      { label: 'Comédie', id: '35' },
      { label: 'Crime', id: '80' },
      { label: 'Documentaire', id: '99' },
      { label: 'Drame', id: '18' },
      { label: 'Familial', id: '10751' },
      { label: 'Mystère', id: '9648' },
      { label: 'Reality', id: '10764' },
      { label: 'Science-Fiction & Fantastique', id: '10765' },
      { label: 'Western', id: '37' },
    ],
    sortOptions: [
      { label: 'Plus populaires', value: 'popularity.desc' },
      { label: 'Moins populaires', value: 'popularity.asc' },
      { label: 'Mieux notés', value: 'vote_average.desc' },
      { label: 'Moins bien notés', value: 'vote_average.asc' },
      { label: 'Plus de votes', value: 'vote_count.desc' },
      { label: 'Moins de votes', value: 'vote_count.asc' },
      { label: 'Titre A→Z', value: 'name.asc' },
      { label: 'Titre Z→A', value: 'name.desc' },
      { label: 'Plus récents', value: 'first_air_date.desc' },
      { label: 'Plus anciens', value: 'first_air_date.asc' },
    ],
  },
  movie: {
    init: 'movie',
    slug: 'film',
    displayName: 'Films',
    genreToKeep: [
      { label: 'Action', id: '28' },
      { label: 'Aventure', id: '12' },
      { label: 'Animation', id: '16' },
      { label: 'Comédie', id: '35' },
      { label: 'Crime', id: '80' },
      { label: 'Documentaire', id: '99' },
      { label: 'Drame', id: '18' },
      { label: 'Familial', id: '10751' },
      { label: 'Fantastique', id: '14' },
      { label: 'Histoire', id: '36' },
      { label: 'Horreur', id: '27' },
      { label: 'Musique', id: '10402' },
      { label: 'Mystère', id: '9648' },
      { label: 'Romance', id: '10749' },
      { label: 'Science-Fiction', id: '878' },
      { label: 'Téléfilm', id: '10770' },
      { label: 'Thriller', id: '53' },
      { label: 'Guerre', id: '10752' },
      { label: 'Western', id: '37' },
    ],
    sortOptions: [
      { label: 'Plus populaires', value: 'popularity.desc' },
      { label: 'Moins populaires', value: 'popularity.asc' },
      { label: 'Mieux notés', value: 'vote_average.desc' },
      { label: 'Moins bien notés', value: 'vote_average.asc' },
      { label: 'Plus de votes', value: 'vote_count.desc' },
      { label: 'Moins de votes', value: 'vote_count.asc' },
      { label: 'Titre A→Z', value: 'title.asc' },
      { label: 'Titre Z→A', value: 'title.desc' },
      { label: 'Plus récents', value: 'primary_release_date.desc' },
      { label: 'Plus anciens', value: 'primary_release_date.asc' },
    ],
  },
  book: {
    init: 'book',
    slug: 'livre',
    displayName: 'Livres',
    genreToKeep: [
      { label: 'Romans', id: 'fiction' },
      { label: 'Jeunesse', id: 'juvenile fiction' },
      { label: 'BD / Mangas', id: 'comics & graphic novels' },
      { label: 'Biographies', id: 'biography & autobiography' },
      { label: 'Histoire', id: 'history' },
      { label: 'Cuisine', id: 'cooking' },
      { label: 'Sciences', id: 'science' },
      { label: 'Développement personnel', id: 'self-help' },
    ],
    sortOptions: [
      { label: 'Plus récents', value: 'newest' },
      { label: 'Plus pertinents', value: 'relevance' },
    ],
  },
};
