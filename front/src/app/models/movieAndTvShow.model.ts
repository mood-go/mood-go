import { ActivityInternalSchema } from './model-serviceStep';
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

export type Type = {
  nameType : string ;
   valueChoiceType: string
  routerLink: string ;
}

// Un choix de l'étape 1 (Livre, Film, Série)
export const ActivityIntSchema = z.object({
  nameActivityInternal: z.string(),
  nameChoiceActivityInternal: ActivityInternalSchema,
  routerLink: z.string(),
});
export type ActivityInt = z.infer<typeof ActivityIntSchema>;

export type Category = {
   nameCategory : string;
   idCategory: number;
  
}

export type Country = {
  nameCountry: string ;
  method : () => void;
  routerLink : string;
}  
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
