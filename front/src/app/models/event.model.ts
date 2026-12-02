export type Event = {
    isLocatedAt:{
        adresse:{
                streetAddress:string[],
                postalCode:string,
                addressLocality:string,
            }},
    hasDescription:{
                description:{
                        fr:string,
                     },
                shortDescription:{
                        fr:string,
                     },
                },
    type: string[],
    hasContact:{
                legalName:string,
                email:string[],
                telephone:string[],
                homepage:string[],
            },
    uuid:string,
    hasMainRepresentation:{
                credit:string,
                locator:string,
    },}

    export type EventResponse = {
        object:{
            total: number,
            page: number,
            page_size: number,
            total_pages: number,
        }}