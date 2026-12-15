import * as z from 'zod';

// Activité choisie à l'étape 1 ('' = pas encore de choix)
export const ActivityInternalSchema = z.enum(['book', 'tv', 'movie', '']);
export type activityInternal = z.infer<typeof ActivityInternalSchema>;
