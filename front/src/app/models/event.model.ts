import * as z from "zod";

export const EventSchema = z.object({
    isLocatedAt: z.array(z.object({
        geo: z.object({
            latitude: z.number(),
            longitude: z.number(),
        }).optional(),
        address: z.array(z.object({
            streetAddress: z.array(z.string()).optional(),
            postalCode: z.string().optional(),
            addressLocality: z.string().optional(),
        })).optional(),
    })).optional(),
    hasDescription: z.array(z.object({
        description: z.object({
            '@fr': z.string(),
        }).optional(),
        shortDescription: z.object({
            '@fr': z.string(),
        }).optional(),
    })).optional(),
    label: z.object({
        '@fr': z.string(),
    }),
    type: z.array(z.string()),
    hasContact: z.array(z.object({
        email: z.array(z.string()),
        telephone: z.array(z.string()),
        homepage: z.array(z.string()),
    })).optional(),
    uuid: z.string(),
    // Image principale : absente sur certains événements
    hasMainRepresentation: z.array(z.object({
        hasAnnotation: z.array(z.object({
            credits: z.array(z.string()).optional(),
            rightsEndDate: z.string().optional(),
        })).optional(),
        hasRelatedResource: z.array(z.object({
            locator: z.array(z.string()).optional(),
        })).optional(),
    })).optional(),
    takesPlaceAt: z.array(z.object({
        endTime: z.string().optional(),   // 'HH:mm'
        startDate: z.string(),            // 'YYYY-MM-DD'
        endDate: z.string().optional(),   // 'YYYY-MM-DD'
        startTime: z.string().optional(), // 'HH:mm'
    })),
    offers: z.array(z.object({
        pricesSpecification: z.array(z.object({
            minPrice: z.number().optional(),
            priceCurrency: z.string().optional(),
            maxPrice: z.number().optional(),
            identifier: z.string().optional(),
        })).optional(),
    })).optional(),
});


export type Event = z.infer<typeof EventSchema>;

export const EventResponseSchema = z.object({
    objects: z.array(EventSchema),
    meta: z.object({
        total: z.number(),
        page: z.number(),
        page_size: z.number(),
        total_pages: z.number(),
    }),
});

export type EventResponse = z.infer<typeof EventResponseSchema>;

// Vérifie avec le schéma Zod que la valeur a bien la forme d'un Event
// TODO: quand event.service utilisera EventResponseSchema.safeParse, vérifier si isEvent est encore utile (sinon le supprimer)
export function isEvent(value: unknown): value is Event {
    return EventSchema.safeParse(value).success;
}

