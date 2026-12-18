import { Component, computed, input } from '@angular/core';
import { DatePipe} from '@angular/common';
import { RouterLink } from '@angular/router';
import { Event } from '../models/event.model';

const TYPE_LABELS: Record<string, string> = {
  Exhibition: 'Exposition',
  CulturalEvent: 'Spectacle',
  Conference: 'Conférence',
  Concert: 'Concert',
  Festival: 'Festival',
  TheaterEvent: 'Théâtre',
  FoodEvent: 'Gastronomie',
  SportsAndLeisurePlace: 'Sports et loisirs',
};


// Icônes à placer dans public/icons/
const TYPE_ICONS: Record<string, string> = {
  Exhibition: './assets/images/events/exposition-ali-syaifullah.webp',
  CulturalEvent: './assets/images/events/theatre-magnific.webp',
  TheaterEvent: './assets/images/events/theatre-magnific.webp',
  Conference: './assets/images/events/conference-magnific.webp',
  Concert: './assets/images/events/concert-magnific.webp',
  Festival: './assets/images/events/fete-kornkun.webp',
  FoodEvent: './assets/images/events/plat-principal-magnific.webp',
  SportsAndLeisurePlace: './assets/images/events/loisirs-aliegns.webp',
};

const first = <T,>(v: T | T[] | undefined | null): T | undefined => (Array.isArray(v) ? v[0] : (v ?? undefined));

@Component({
  imports: [DatePipe, RouterLink],
  selector: 'app-event-card',
  styleUrl: './event-card.css',
  templateUrl: './event-card.html',
})
export class EventCard {
  events = input<Event>();

  
  // Premier type reconnu : sert au libellé du badge ET à l'icône
  private readonly knownType = computed(() => (this.events()?.type?? []).find((t) => TYPE_LABELS[t]));
  
  readonly typeLabel = computed(() => {
    const known = this.knownType();
    return known ? TYPE_LABELS[known] : 'Événement';
  });

  // Valeur CSS pour le masque de l'icône ; null si le type n'a pas d'icône (on garde alors la punaise)
  readonly iconUrl = computed(() => {
    const known = this.knownType();
    const src = known ? TYPE_ICONS[known] : undefined;
    return src ? `url("${src}")` : null;
  });

  // Prochaine période à venir, sinon la première
  readonly period = computed(() => {
    const periods = this.events()?.takesPlaceAt ?? [];
    const today = new Date().toISOString().slice(0, 10);
    return periods.find((p) => (p.endDate ?? p.startDate) >= today) ?? periods[0];
  });

  readonly extraDates = computed(() => Math.max((this.events()?.takesPlaceAt?.length ?? 0) - 1, 0));

  readonly city = computed(() => {
    const address = first(first(this.events()?.isLocatedAt)?.geo);
    return first(address?.latitude || address?.longitude) as string | undefined;
  });
}
