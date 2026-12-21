import * as z from 'zod';
import { toBook } from '../../mappers/book.mappers';

// ---------- Output shape (what the app uses) ----------
export const BookSchema = z.object({
  id: z.string(),
  title: z.string(),
  subtitle: z.string().nullable(),
  authors: z.array(z.string()),
  publisher: z.string().nullable(),
  publishedDate: z.string().nullable(), // "1985" or "2020-09-24"
  description: z.string().nullable(),
  pageCount: z.number().int().positive().nullable(),
  categories: z.array(z.string()),
  language: z.string().nullable(),
  isbn: z.string().nullable(),
  coverUrl: z.string().nullable(),
  previewUrl: z.string().nullable(),
  buyUrl: z.string().nullable(),
  price: z.number().nonnegative().nullable(),
  currency: z.string().length(3).nullable(), // ISO 4217, e.g. "EUR"
});

export type Book = z.infer<typeof BookSchema>;

// ---------- Input shape (raw Google Books response) ----------
// Google omits missing fields instead of sending null: use .optional(), not .nullable()
const GoogleVolumeSchema = z.object({
  id: z.string(),
  volumeInfo: z.object({
    title: z.string(),
    subtitle: z.string().optional(),
    authors: z.array(z.string()).optional(),
    publisher: z.string().optional(),
    publishedDate: z.string().optional(),
    description: z.string().optional(),
    industryIdentifiers: z.array(z.object({ type: z.string(), identifier: z.string() })).optional(),
    pageCount: z.number().optional(),
    categories: z.array(z.string()).optional(),
    language: z.string().optional(),
    imageLinks: z.object({ thumbnail: z.string().optional() }).optional(),
    previewLink: z.string().optional(),
  }),
  saleInfo: z
    .object({
      saleability: z.string().optional(),
      buyLink: z.string().optional(),
      retailPrice: z.object({ amount: z.number(), currencyCode: z.string() }).optional(),
    })
    .optional(),
});

export type GoogleVolume = z.infer<typeof GoogleVolumeSchema>;

// Validates Google's shape, then maps each volume to a Book
export const BookResponseSchema = z
  .object({
    totalItems: z.number().int().nonnegative(),
    items: z.array(GoogleVolumeSchema).optional(), // absent when there is no result
  })
  .transform(({ totalItems, items }) => ({
    totalItems,
    items: (items ?? []).map(toBook),
  }));

export type BookResponse = z.infer<typeof BookResponseSchema>;

export const SingleBookResponseSchema = GoogleVolumeSchema.transform(toBook);
