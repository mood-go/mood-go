import { Movie, MovieSchema } from './movie.model';

const validMovie: Movie = {
  adult: false,
  backdrop_path: '/fond-de-test.jpg',
  id: 42,
  title: 'Film de test',
  original_language: 'fr',
  original_title: 'Film de test',
  overview: 'Résumé du film de test',
  poster_path: '/affiche-de-test.jpg',
  genre_ids: [28, 12],
  popularity: 15.3,
  release_date: '2026-01-01',
  video: false,
  vote_average: 7.5,
  vote_count: 120,
};

describe('MovieSchema', () => {
  it('should accept a valid movie', () => {
    expect(MovieSchema.safeParse(validMovie).success).toBe(true);
  });

  it('should reject a movie when the id is not a number', () => {
    const invalidMovie = { ...validMovie, id: 'id' };
    expect(MovieSchema.safeParse(invalidMovie).success).toBe(false);
  });

  it('should accept a movie when the poster is null', () => {
    const movie = { ...validMovie, poster_path: null };
    expect(MovieSchema.safeParse(movie).success).toBe(true);
  });

  it('should accept a movie when the release date is missing', () => {
    const movie = { ...validMovie, release_date: undefined };
    expect(MovieSchema.safeParse(movie).success).toBe(true);
  });

  it('should reject a movie when the release date is null', () => {
    const invalidMovie = { ...validMovie, release_date: null };
    expect(MovieSchema.safeParse(invalidMovie).success).toBe(false);
  });
});
