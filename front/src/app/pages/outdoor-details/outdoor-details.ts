import { DatePipe } from '@angular/common';
import { Component, computed, inject, input, OnInit, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { Button } from '../../components/button/button';
import { Event } from '../../models/event.model';
import { Status } from '../../models/status.model';
import { EventService } from '../../services/event.service';

@Component({
  imports: [DatePipe, RouterLink, Button],
  selector: 'app-outdoor-details',
  styleUrl: './outdoor-details.css',
  templateUrl: './outdoor-details.html',
})
export class OutdoorDetails implements OnInit {
  private readonly eventService = inject(EventService);
  private readonly router = inject(Router);

  readonly id = input.required<string>();

  readonly event = signal<Event | null>(null);
  readonly status = signal<Status>('loading');

  readonly schedule = computed(() => this.event()?.takesPlaceAt[0]);
  readonly address = computed(() => this.event()?.isLocatedAt?.[0]?.address?.[0]);

  readonly formattedAddress = computed(() => {
    const addr = this.address();
    if (!addr) return null;
    const parts = [addr.streetAddress?.[0], addr.addressLocality].filter(Boolean);
    return parts.length > 0 ? parts.join(', ') : null;
  });

  readonly description = computed(() => {
    const desc = this.event()?.hasDescription?.[0];
    return desc?.description?.['@fr'] ?? desc?.shortDescription?.['@fr'] ?? null;
  });

  readonly imageUrl = computed(
    () => this.event()?.hasMainRepresentation?.[0]?.hasRelatedResource?.[0]?.locator?.[0] ?? null,
  );

  readonly priceLabel = computed(() => {
    const spec = this.event()?.offers?.[0]?.pricesSpecification?.[0];
    if (!spec) return null;

    const currency = spec.priceCurrency === 'EUR' || !spec.priceCurrency ? '€' : spec.priceCurrency;
    const { minPrice, maxPrice } = spec;

    if (minPrice === 0 && (maxPrice === undefined || maxPrice === 0)) {
      return 'Gratuit';
    }
    if (minPrice !== undefined && maxPrice !== undefined && minPrice !== maxPrice) {
      return `${minPrice} – ${maxPrice} ${currency}`;
    }
    const price = minPrice ?? maxPrice;
    return price !== undefined ? `${price} ${currency}` : null;
  });

  async ngOnInit(): Promise<void> {
    try {
      const event = await this.eventService.getById(this.id());
      if (event === null) {
        this.router.navigate(['/evenement/introuvable']);
        return;
      }
      this.event.set(event);
      this.status.set('success');
    } catch (e) {
      console.error(e);
      this.status.set('error');
    }
  }
}
