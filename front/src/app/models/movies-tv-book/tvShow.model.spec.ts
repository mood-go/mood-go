import { TvShow, TvShowSchema, TvShowStatusSchema } from './tvShow.model';

const validTvShow: TvShow = {
  adult: false,
  backdrop_path: '/fond-de-test.jpg',
  id: 43,
  name: 'Série de test',
  original_language: 'fr',
  original_name: 'Série de test',
  overview: 'Résumé de la série de test',
  poster_path: '/affiche-de-test.jpg',
  genre_ids: [18, 35],
  popularity: 22.4,
  first_air_date: '2025-09-15',
  vote_average: 8.2,
  vote_count: 340,
  origin_country: ['FR'],
};

describe('TvShowSchema', () => {
  it('should accept a valid tv show', () => {
    expect(TvShowSchema.safeParse(validTvShow).success).toBe(true);
  });

  it('should reject a tv show when the id is not a number', () => {
    const invalidTvShow = { ...validTvShow, id: 'id' };
    expect(TvShowSchema.safeParse(invalidTvShow).success).toBe(false);
  });

  it('should accept a tv show when the poster is null', () => {
    const tvShow = { ...validTvShow, poster_path: null };
    expect(TvShowSchema.safeParse(tvShow).success).toBe(true);
  });

  it('should accept a tv show when the first air date is missing', () => {
    const tvShow = { ...validTvShow, first_air_date: undefined };
    expect(TvShowSchema.safeParse(tvShow).success).toBe(true);
  });

  it('should reject a tv show when the first air date is null', () => {
    const invalidTvShow = { ...validTvShow, first_air_date: null };
    expect(TvShowSchema.safeParse(invalidTvShow).success).toBe(false);
  });
});

describe('TvShowStatusSchema', () => {
  it('should accept a known status', () => {
    expect(TvShowStatusSchema.safeParse('Ended').success).toBe(true);
  });

  it('should accept a null status', () => {
    expect(TvShowStatusSchema.safeParse(null).success).toBe(true);
  });

  it('should reject an unknown status', () => {
    expect(TvShowStatusSchema.safeParse('Inconnu').success).toBe(false);
  });
});
