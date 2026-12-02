export type Event = {
    isLocatedAt:{
        adresse:{
                streetAddress:string,
                postalCode:string,
                addressLocality:string,
            }}
    description:{
                fr:string,
            },
     shortDescription:{
                fr:string,
            },
    type: string,
    hasContact:{
                legalName:string,
                email:string,
                telephone:string,
                homepage:string,
            },
    uuid:string,
    hasMainRepresentation:{
                credit:string,
                locator:string,
    },}

    export type EventResponse = {
        page: number;
        results: Event[];
        total_pages: number;
        total_results: number;
    };