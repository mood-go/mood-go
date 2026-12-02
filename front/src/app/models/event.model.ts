export type Event = {
    isLocatedAt: {
        geo: {
            latitude: number,
            longitude: number,
        }
        adress: {
            streetAddress: string[],
            postalCode: string,
            addressLocality: string,
        }
    },
    hasDescription: {
        description: {
            '@fr': string,
        },
        shortDescription: {
            '@fr': string,
        },
    },
    type: string[],
    hasContact: [
        legalName: string,
        email: string[],
        telephone: string[],
        homepage: string[],
    ],
    uuid: string,
    hasMainRepresentation: [
        hasAnnotation: [
            credit: string[],
            rightsEndDate: string,
        ],
        hasRelatedRessource: [
            locator: string[],
        ],
    ],
    takesPlaceAt: {
        endTime: string,
        startDate: string,
    },
    offers: [{
        pricesSpecification: [{
            minPrice: number,
            priceCurrency: string,
            maxPrice: number,
            identifier: string,
        },],},],

}


export type EventResponse = {
    objects: event[],
    meta: {
    total: number,
    page: number,
    page_size: number,
    total_pages: number,
},}
