export type Event = {
    isLocatedAt?: {
        geo?: {
            latitude: number,
            longitude: number,
        }
        address?: {
            streetAddress?: string[],
            postalCode?: string,
            addressLocality?: string,
        }[]
    }[],
    hasDescription: {
        description: {
            '@fr': string,
        },
        shortDescription: {
            '@fr': string,
        },
    },
    label:{
        '@fr': string,
    },
    type: string[],
    hasContact: [{
        email: string[],
        telephone: string[],
        homepage: string[],
}],
    uuid: string,
    // Image principale : absente sur certains événements
    hasMainRepresentation?: {
        hasAnnotation?: {
            credits?: string[],
            rightsEndDate?: string,
        }[],
        hasRelatedResource?: {
            locator?: string[],
        }[],
    }[],
    takesPlaceAt: {
        endTime?: string,   // 'HH:mm'
        startDate: string,  // 'YYYY-MM-DD'
        endDate?: string,   // 'YYYY-MM-DD'
        startTime?: string, // 'HH:mm'
    }[],
    offers: [{
        pricesSpecification: [{
            minPrice: number,
            priceCurrency: string,
            maxPrice: number,
            identifier: string,
        },],},],

}


export type EventResponse = {
    objects: Event[],
    meta: {
    total: number,
    page: number,
    page_size: number,
    total_pages: number,
},}

// Vérifie le minimum indispensable pour afficher un événement : un uuid et un titre.
// Les autres champs peuvent manquer : on les lit avec "?." à l'affichage.
export function isEvent(value: unknown): value is Event {
    if (typeof value !== 'object' || value === null) return false;
    if (!('uuid' in value) || typeof value.uuid !== 'string') return false;
    if (!('label' in value) || typeof value.label !== 'object' || value.label === null) return false;
    return '@fr' in value.label && typeof value.label['@fr'] === 'string';
}
