import { DatePipe } from '@angular/common';
import { Component } from '@angular/core';

// mocks/events.mock.ts
export const eventsResponseMock = {
  objects: [
    {
      uuid: "3f1c2a9e-8b4d-4c6a-9e2f-7a1b5c8d0e11",
      uri: "https://data.datatourisme.fr/37/3f1c2a9e-8b4d-4c6a-9e2f-7a1b5c8d0e11",
      type: "EntertainmentAndEvent",
      label: "Marché de Noël",
      hasDescription: [
        {
          shortDescription: "Marché de Noël sur trois lieux du centre-ville de Tours.",
          description:
            "Le marché de Noël de Tours vous accueille sur trois lieux distincts avec une dizaine de chalets à chaque lieux : boulevard Heurteloup, Place de la Résistance et Place Anatole France. On trouvera dans les chalets des produits du terroir, des objets de fabrication artisanale, des bijoux et autres idées cadeaux.",
        },
      ],
      takesPlaceAt: [
        {
          startDate: "2026-11-27T00:00:00.000Z",
          endDate: "2026-12-27T00:00:00.000Z",
          startTime: "2026-11-27T10:00:00.000Z",
          endTime: "2026-11-27T20:00:00.000Z",
          appliesOnDay: [
            { label: "Lundi", key: "Monday" },
            { label: "Mardi", key: "Tuesday" },
            { label: "Mercredi", key: "Wednesday" },
            { label: "Jeudi", key: "Thursday" },
            { label: "Vendredi", key: "Friday" },
            { label: "Samedi", key: "Saturday" },
            { label: "Dimanche", key: "Sunday" },
          ],
          openingDetails: "Tous les jours",
        },
      ],
      isLocatedAt: [
        {
          address: [
            {
              streetAddress: "Boulevard Heurteloup",
              postalCode: "37000",
              addressLocality: "Tours",
              hasAddressCity: {
                label: "Tours",
                insee: "37261",
                isPartOfDepartment: {
                  label: "Indre-et-Loire",
                  insee: "37",
                  isPartOfRegion: {
                    label: "Centre-Val de Loire",
                    insee: "24",
                    isPartOfCountry: { label: "France" },
                  },
                },
              },
            },
          ],
          geo: {
            latitude: 47.3905,
            longitude: 0.6935,
          },
        },
      ],
      lastUpdate: "2026-11-20T08:30:00.000Z",
    },
  ],
  meta: {
    total: 1,
    page: 1,
    page_size: 20,
    total_pages: 1,
    next: null,
    previous: null,
  },
};

export const eventMock = eventsResponseMock.objects[0];
export type Event = typeof eventMock;

@Component({
  imports: [DatePipe],
  selector: 'app-outdoor-details',
  styleUrl: './outdoor-details.css',
  templateUrl: './outdoor-details.html',
})
export class OutdoorDetails {
  protected readonly event = eventMock;
  protected readonly schedule = this.event.takesPlaceAt[0];
  protected readonly address = this.event.isLocatedAt[0].address[0];
  protected readonly description = this.event.hasDescription[0].description;
}
