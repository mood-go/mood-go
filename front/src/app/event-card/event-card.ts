import { Component, computed, input } from '@angular/core';
import { DatePipe} from '@angular/common';
import { Event } from '../models/event.model';

const TYPE_LABELS: Record<string, string> = { // Dictionnaire de correspondance entre les types d'événements et leurs étiquettes en français
  Exhibition: 'Exposition',
  ShowEvent: 'Spectacle',
  Conference: 'Conférence',
  Concert: 'Concert',
  Festival: 'Festival',
  TheaterEvent: 'Théâtre',
};

const first = <T,>(v: T | T[] | undefined | null): T | undefined => (Array.isArray(v) ? v[0] : (v ?? undefined)); // Renvoie le premier élément d'un tableau, ou la valeur elle-même si ce n'est pas un tableau, ou undefined si c'est null ou undefined

@Component({
  imports: [DatePipe],
  selector: 'app-event-card',
  styleUrl: './event-card.css',
  templateUrl: './event-card.html',
})
export class EventCard {
  events = input<Event>();

  readonly typeLabel = computed(() => {
    const known = (this.events()?.type ?? []).find((t) => TYPE_LABELS[t]);
    return known ? TYPE_LABELS[known] : 'Événement';
  });

  // Prochaine période à venir, sinon la première
  readonly period = computed(() => {
    const periods = this.events()?.takesPlaceAt ?? [];
    const today = new Date().toISOString().slice(0, 10);
    return periods.find((p) => (p.endDate ?? p.startDate) >= today) ?? periods[0];
  });

  readonly extraDates = computed(() => Math.max((this.events()?.takesPlaceAt?.length ?? 0) - 1, 0)); 
  // Nombre de périodes supplémentaires (au-delà de la première) pour l'événement

  readonly city = computed(() => {
    const address = first(first(this.events()?.isLocatedAt)?.geo);
    return first(address?.latitude || address?.longitude) as string | undefined;
  });
}
