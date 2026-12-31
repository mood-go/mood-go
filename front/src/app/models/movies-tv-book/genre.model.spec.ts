import { Genre, GenreResponseSchema, GenreSchema } from './genre.model';

const validGenre: Genre = { id: 28, name: 'Action' };

describe('GenreSchema', () => {
  it('should accept a valid genre', () => {
    expect(GenreSchema.safeParse(validGenre).success).toBe(true);
  });

  it('should reject a genre when the id is not a number', () => {
    const invalidGenre = { ...validGenre, id: 'id' };
    expect(GenreSchema.safeParse(invalidGenre).success).toBe(false);
  });

  it('should reject a genre when the name is missing', () => {
    const invalidGenre = { ...validGenre, name: undefined };
    expect(GenreSchema.safeParse(invalidGenre).success).toBe(false);
  });
});

describe('GenreResponseSchema', () => {
  it('should accept an empty list of genres', () => {
    expect(GenreResponseSchema.safeParse({ genres: [] }).success).toBe(true);
  });

  it('should reject the whole list when one genre is invalid', () => {
    const response = { genres: [validGenre, { id: 12 }] };
    expect(GenreResponseSchema.safeParse(response).success).toBe(false);
  });
});
