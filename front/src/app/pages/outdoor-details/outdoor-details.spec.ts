import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { OutdoorDetails } from './outdoor-details';
import { EventService } from '../../services/event.service';
import { Event } from '../../models/event.model';

const eventMock: Event = {
  uuid: 'test-id',
  label: { '@fr': 'Marché de Noël' },
  type: ['EntertainmentAndEvent'],
  takesPlaceAt: [{ startDate: '2026-11-27', startTime: '11:00', endTime: '21:00' }],
  isLocatedAt: [
    {
      address: [{ streetAddress: ['Boulevard Heurteloup'], addressLocality: 'Tours' }],
    },
  ],
  hasDescription: [{ description: { '@fr': 'Chalets et produits du terroir.' } }],
  offers: [{ pricesSpecification: [{ minPrice: 5, maxPrice: 12, priceCurrency: 'EUR' }] }],
};

describe('OutdoorDetails', () => {
  async function createComponent(getById: () => Promise<Event | null>) {
    await TestBed.configureTestingModule({
      imports: [OutdoorDetails],
      providers: [provideRouter([]), { provide: EventService, useValue: { getById } }],
    }).compileComponents();

    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);

    const fixture: ComponentFixture<OutdoorDetails> = TestBed.createComponent(OutdoorDetails);
    fixture.componentRef.setInput('id', 'test-id');
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    return { fixture, component: fixture.componentInstance, navigateSpy };
  }

  it('should create', async () => {
    const { component } = await createComponent(() => Promise.resolve(eventMock));
    expect(component).toBeTruthy();
  });

  it('should display event details (title, address, description, price)', async () => {
    const { fixture } = await createComponent(() => Promise.resolve(eventMock));
    const text = fixture.nativeElement.textContent;

    expect(text).toContain('Marché de Noël');
    expect(text).toContain('Boulevard Heurteloup, Tours');
    expect(text).toContain('Chalets et produits du terroir.');
    expect(text).toContain('5 – 12 €');
  });

  it('should display "Gratuit" and fallback to shortDescription', async () => {
    const freeEvent: Event = {
      uuid: 'free-id',
      label: { '@fr': 'Concert gratuit' },
      type: ['Concert'],
      takesPlaceAt: [{ startDate: '2026-12-01' }],
      hasDescription: [{ shortDescription: { '@fr': 'Résumé court.' } }],
      offers: [{ pricesSpecification: [{ minPrice: 0, priceCurrency: 'EUR' }] }],
    };

    const { fixture } = await createComponent(() => Promise.resolve(freeEvent));
    const text = fixture.nativeElement.textContent;

    expect(text).toContain('Gratuit');
    expect(text).toContain('Résumé court.');
  });

  it('should redirect to /evenement/introuvable when event is not found', async () => {
    const { navigateSpy } = await createComponent(() => Promise.resolve(null));

    expect(navigateSpy).toHaveBeenCalledWith(['/evenement/introuvable']);
  });

  it('should display error message when API fails', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { fixture, component } = await createComponent(() =>
      Promise.reject(new Error('API down')),
    );
    consoleSpy.mockRestore();

    expect(component.status()).toBe('error');
    expect(fixture.nativeElement.textContent).toContain("Oups, quelque chose s'est mal passé");
  });
});
