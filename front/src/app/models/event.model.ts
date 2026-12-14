import * as z from "zod";

export const EventSchema = z.object({
    isLocatedAt: z.object({
        geo: z.object({
            latitude: z.number(),
            longitude: z.number(),
        }),
        adress: z.object({
            streetAddress: z.array(z.string()),
            postalCode: z.string(),
            addressLocality: z.string(),
        }),
    }),
    hasDescription: z.object({
        description: z.object({
            '@fr': z.string(),
        }),
        shortDescription: z.object({
            '@fr': z.string(),
        }),
    }),
    label: z.object({
        '@fr': z.string(),
    }),
    type: z.array(z.string()),
    hasContact: z.array(z.object({
        email: z.array(z.string()),
        telephone: z.array(z.string()),
        homepage: z.array(z.string()),
    })),
    uuid: z.string(),
    hasMainRepresentation: z.array(z.object({
        hasAnnotation: z.array(z.object({
            credit: z.array(z.string()),
            rightsEndDate: z.string(),
        })),
        hasRelatedRessource: z.array(z.object({
            locator: z.array(z.string()),
        })),
    })),
    takesPlaceAt: z.array(z.object({
        endTime: z.string(),
        startDate: z.string(),
        endDate: z.string(),
        startTime: z.string(),
    })),
    offers: z.array(z.object({
        pricesSpecification: z.array(z.object({
            minPrice: z.number(),
            priceCurrency: z.string(),
            maxPrice: z.number(),
            identifier: z.string(),
        })),
    })),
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
