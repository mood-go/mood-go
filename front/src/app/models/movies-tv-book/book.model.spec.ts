import {
  Book,
  BookResponseSchema,
  BookSchema,
  GoogleVolume,
  SingleBookResponseSchema,
} from './book.model';

const validBook: Book = {
  id: '44',
  title: 'Livre de test',
  subtitle: null,
  authors: ['Autrice de test'],
  publisher: 'Éditeur de test',
  publishedDate: '2024-03-10',
  description: 'Résumé du livre de test',
  pageCount: 320,
  categories: ['Romans'],
  language: 'fr',
  isbn: '9780000000000',
  coverUrl: null,
  previewUrl: null,
  buyUrl: null,
  price: 19.9,
  currency: 'EUR',
};

const minimalVolume: GoogleVolume = {
  id: '44',
  volumeInfo: { title: 'Livre de test' },
};

describe('BookSchema', () => {
  it('should accept a valid book', () => {
    expect(BookSchema.safeParse(validBook).success).toBe(true);
  });

  it('should reject a book when the id is not a string', () => {
    const invalidBook = { ...validBook, id: 44 };
    expect(BookSchema.safeParse(invalidBook).success).toBe(false);
  });

  it('should accept a book when the page count is null', () => {
    const book = { ...validBook, pageCount: null };
    expect(BookSchema.safeParse(book).success).toBe(true);
  });

  it('should reject a book when the page count is zero', () => {
    const invalidBook = { ...validBook, pageCount: 0 };
    expect(BookSchema.safeParse(invalidBook).success).toBe(false);
  });

  it('should accept a book when the price is zero', () => {
    const book = { ...validBook, price: 0 };
    expect(BookSchema.safeParse(book).success).toBe(true);
  });

  it('should reject a book when the price is negative', () => {
    const invalidBook = { ...validBook, price: -1 };
    expect(BookSchema.safeParse(invalidBook).success).toBe(false);
  });

  it('should reject a book when the currency does not have three letters', () => {
    const invalidBook = { ...validBook, currency: 'EURO' };
    expect(BookSchema.safeParse(invalidBook).success).toBe(false);
  });
});

describe('SingleBookResponseSchema', () => {
  it('should turn a volume with only the required fields into a valid book', () => {
    const book = SingleBookResponseSchema.parse(minimalVolume);
    expect(book.title).toBe('Livre de test');
    expect(BookSchema.safeParse(book).success).toBe(true);
  });

  it('should reject a volume when the title is missing', () => {
    const invalidVolume = { ...minimalVolume, volumeInfo: {} };
    expect(SingleBookResponseSchema.safeParse(invalidVolume).success).toBe(false);
  });
});

describe('BookResponseSchema', () => {
  it('should return the books of the response', () => {
    const response = BookResponseSchema.parse({ totalItems: 1, items: [minimalVolume] });
    expect(response.items.map((book) => book.id)).toEqual(['44']);
  });

  it('should return an empty list when the items are missing', () => {
    const response = BookResponseSchema.parse({ totalItems: 0 });
    expect(response.items).toEqual([]);
  });
});
