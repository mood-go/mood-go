import { Book, GoogleVolume } from '../models/movies-tv-book/book.model';
import { MediaDetails } from '../models/movies-tv-book/media.model';
import { FALLBACK_IMAGE_URL } from '../utils/tmdb-image';

export function toBook({ id, volumeInfo: info, saleInfo }: GoogleVolume): Book {
  const forSale = saleInfo?.saleability === 'FOR_SALE';
  return {
    id,
    title: info.title,
    subtitle: info.subtitle ?? null,
    authors: info.authors ?? [],
    publisher: info.publisher ?? null,
    publishedDate: info.publishedDate ?? null,
    description: info.description ?? null,
    pageCount: info.pageCount && info.pageCount > 0 ? info.pageCount : null, // Google sends 0 when unknown
    categories: info.categories ?? [],
    language: info.language ?? null,
    isbn: extractIsbn(info.industryIdentifiers),
    coverUrl: toHttps(info.imageLinks?.thumbnail),
    previewUrl: toHttps(info.previewLink),
    buyUrl: forSale ? (saleInfo?.buyLink ?? null) : null,
    price: forSale ? (saleInfo?.retailPrice?.amount ?? null) : null,
    currency: forSale ? (saleInfo?.retailPrice?.currencyCode ?? null) : null,
  };
}

export function toBookCards(book: Book): MediaDetails {
  return {
    id: book.id,
    mediaType: 'book',
    title: book.title,
    author: book.authors.length > 0 ? { name: book.authors, type: 'Auteur·e' } : null,
    releaseDate: book.publishedDate,
    duration: book.pageCount ? { duration: book.pageCount, type: 'page(s)' } : null,
    description: book.description,
    providerUrl: null,
    casting: null,
    rating: null,
    imageUrl: book.coverUrl ?? FALLBACK_IMAGE_URL,
    imageKind: book.coverUrl ? 'posterBook' : 'fallback',
    genres: book.categories,
    bookInfo: {
      buyUrl: book.buyUrl,
      publisher: book.publisher,
      price: book.price,
      currency: book.currency,
    },
  };
}

/** Prefer ISBN_13, fall back to ISBN_10; ignore "OTHER" identifiers. */
function extractIsbn(ids: GoogleVolume['volumeInfo']['industryIdentifiers']): string | null {
  return (
    ids?.find((i) => i.type === 'ISBN_13')?.identifier ??
    ids?.find((i) => i.type === 'ISBN_10')?.identifier ??
    null
  );
}

/** Google returns http:// URLs, blocked as mixed content on an https page. */
function toHttps(url?: string): string | null {
  return url ? url.replace(/^http:\/\//, 'https://') : null;
}
