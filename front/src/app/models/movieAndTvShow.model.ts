import * as z from 'zod';

export const GenreSchema = z.object({
  id: z.number(),
  name: z.string(),
});
export type Genre = z.infer<typeof GenreSchema>;

export const CompanySchema = z.object({
  id: z.number(),
  logo_path: z.string().nullable(),
  name: z.string(),
  origin_country: z.string(),
});
export type Company = z.infer<typeof CompanySchema>;

export const ProductionCountrySchema = z.object({
  iso_3166_1: z.string(),
  name: z.string(),
});
export type ProductionCountry = z.infer<typeof ProductionCountrySchema>;

export const SpokenLanguageSchema = z.object({
  english_name: z.string(),
  iso_639_1: z.string(),
  name: z.string(),
});
export type SpokenLanguage = z.infer<typeof SpokenLanguageSchema>;

export const CastMemberSchema = z.object({
  name: z.string(),
});
export type CastMember = z.infer<typeof CastMemberSchema>;

export const WatchProvidersSchema = z.object({
  results: z.object({
    FR: z
      .object({
        link: z.string(),
      })
      .optional(),
  }),
});
export type WatchProviders = z.infer<typeof WatchProvidersSchema>;

export function isCastMember(value: unknown): value is CastMember {
  return (
    typeof value === 'object' &&
    value !== null &&
    'name' in value &&
    typeof value.name === 'string'
  );
}

export function isWatchProvider(value: unknown): value is WatchProviders {
  return (
    typeof value === 'object' &&
    value !== null &&
    'results' in value &&
    typeof value.results === 'object' &&
    value.results !== null
  );
}
