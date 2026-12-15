import * as z from 'zod';

// Un pays renvoyé par TMDB (/configuration/countries)
export const CountrySchema = z.object({
  iso_3166_1: z.string(),
  english_name: z.string(),
  native_name: z.string(),
});
export type Country = z.infer<typeof CountrySchema>;

// La réponse de TMDB est directement une liste de pays
export const CountriesResponseSchema = z.array(CountrySchema);
export type CountriesResponse = z.infer<typeof CountriesResponseSchema>;
