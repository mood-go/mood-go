import { Event, EventResponseSchema, EventSchema } from './event.model';

const validEvent: Event = {
  uuid: 'evenement-de-test',
  label: { '@fr': 'Événement de test' },
  type: ['Concert'],
  takesPlaceAt: [
    { startDate: '2026-06-01', endDate: '2026-06-02', startTime: '20:00', endTime: '22:30' },
  ],
  isLocatedAt: [
    {
      geo: { latitude: 47.39, longitude: 0.68 },
      address: [
        { streetAddress: ['1 rue de Test'], postalCode: '37000', addressLocality: 'Tours' },
      ],
    },
  ],
  hasDescription: [{ description: { '@fr': 'Description de test' } }],
  offers: [{ pricesSpecification: [{ minPrice: 10, maxPrice: 25, priceCurrency: 'EUR' }] }],
};

const validMeta = { total: 1, page: 1, page_size: 10, total_pages: 1 };

describe('EventSchema', () => {
  it('should accept a valid event', () => {
    expect(EventSchema.safeParse(validEvent).success).toBe(true);
  });

  it('should accept an event with only the required fields', () => {
    const event = {
      uuid: 'evenement-de-test',
      label: { '@fr': 'Événement de test' },
      type: ['Concert'],
      takesPlaceAt: [{ startDate: '2026-06-01' }],
    };
    expect(EventSchema.safeParse(event).success).toBe(true);
  });

  it('should reject an event when the uuid is not a string', () => {
    const invalidEvent = { ...validEvent, uuid: 42 };
    expect(EventSchema.safeParse(invalidEvent).success).toBe(false);
  });

  it('should reject an event when the french label is missing', () => {
    const invalidEvent = { ...validEvent, label: {} };
    expect(EventSchema.safeParse(invalidEvent).success).toBe(false);
  });

  it('should reject an event when the start date is missing', () => {
    const invalidEvent = { ...validEvent, takesPlaceAt: [{ endDate: '2026-06-02' }] };
    expect(EventSchema.safeParse(invalidEvent).success).toBe(false);
  });
});

describe('EventResponseSchema', () => {
  it('should accept a valid response', () => {
    const response = { objects: [validEvent], meta: validMeta };
    expect(EventResponseSchema.safeParse(response).success).toBe(true);
  });

  it('should reject a response when the pagination data is missing', () => {
    const response = { objects: [validEvent] };
    expect(EventResponseSchema.safeParse(response).success).toBe(false);
  });
});
