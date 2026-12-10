// recupère les événements depuis l'API et les stocke dans des signaux pour que le template puisse les afficher
import { computed, inject, Service, signal } from '@angular/core';
import { EventFilters, EventService } from './event.service';
import { Event } from '../models/event.model';
import { Status } from '../models/status.model';

@Service()
export class EventStoreService {
  private readonly eventService = inject(EventService);
  readonly pageSize = 6;

  // --- Données ---
  readonly events = signal<Event[]>([]);
  readonly status = signal<Status>('loading');
  readonly total = signal(0);

  // --- Filtres ---
  readonly search = signal('');
  readonly type = signal('');
  readonly theme = signal('');
  readonly date = signal('');
  readonly page = signal(0); // à partir de 0

  readonly pageCount = computed(() => Math.ceil(this.total() / this.pageSize));

  private readonly filters = computed<EventFilters>(() => ({
    search: this.search(),
    type: this.type(),
    theme: this.theme(),
    date: this.date(),
  }));

  private requestId = 0;
  private searchTimer?: ReturnType<typeof setTimeout>;

  async goTo(page: number): Promise<void> {
    const id = ++this.requestId; // identifie cette requête
    this.status.set('loading');
    try {
      const res = await this.eventService.getPage(page + 1, this.pageSize, this.filters());
      if (id !== this.requestId) return; // une requête plus récente est partie : on ignore
      this.events.set(res.objects);
      this.total.set(res.meta.total);
      this.page.set(page);
      this.status.set('success');
    } catch (e) {
      console.error(e);
      if (id === this.requestId) this.status.set('error');
    }
  }

  // Texte : on attend 400 ms après la dernière frappe (quota de 1000 requêtes/heure)
  setSearch(v: string) {
    this.search.set(v);
    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(() => this.goTo(0), 400);
  }

  // Les autres filtres sont des choix ponctuels : on recharge tout de suite
  setType(v: string)  { this.type.set(v);  this.goTo(0); }
  setTheme(v: string) { this.theme.set(v); this.goTo(0); }
  setDate(v: string)  { this.date.set(v);  this.goTo(0); }

  reset() {
    this.search.set(''); this.type.set(''); this.theme.set(''); this.date.set('');
    this.goTo(0);
  }
}