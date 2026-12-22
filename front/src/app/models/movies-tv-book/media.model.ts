import * as z from 'zod';
import { ImageKindSchema } from '../../utils/tmdb-image';

export const MediaDetailsSchema = z.object({
  id: z.string(),
  mediaType: z.enum(['movie', 'tv', 'book']),
  title: z.string(),
  author: z
    .object({
      name: z.array(z.string()),
      type: z.enum(['Réalisateur·rice', 'Créateur·rice', 'Auteur·e']),
    })
    .nullable(),
  releaseDate: z.string().nullable(),
  duration: z
    .object({
      duration: z.number(),
      type: z.enum(['min', 'page(s)', 'saison(s)']),
    })
    .nullable(),
  description: z.string().nullable(),
  providerUrl: z.string().nullable(),
  casting: z.array(z.string()).nullable(),
  rating: z.number().nullable(), // note sur 10
  imageUrl: z.string().nullable(),
  imageKind: ImageKindSchema,

  genres: z.array(z.string()),
  bookInfo: z
    .object({
      buyUrl: z.string().nullable(),
      publisher: z.string().nullable(),
      price: z.number().nullable(),
      currency: z.string().nullable(),
    })
    .nullable(),
});
export type MediaDetails = z.infer<typeof MediaDetailsSchema>;
