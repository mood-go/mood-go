import { computed, inject, Service, signal } from '@angular/core';
import { EventService } from './event.service.service';

@Service()
export class EventStoreService {
eventsService =inject(EventService);
 readonly pageSize = 6;
private readonly pageState = signal(0); // la page affichée, comptée à partir de 0
private readonly totalState = signal(0); // le nombre de produits chez DummyJSON
readonly page = this.pageState.asReadonly();
readonly pageCount = computed(() => Math.ceil(this.totalState() / this.pageSize));

async goTo(page: number): Promise<void> {
  if (page === this.pageState() && this.eventsService.events().length > 0) return; // cette page est déjà en mémoire
  this.eventsService.eventStatus.set('loading');
  try {
    const response = await this.eventsService.getPage(page * this.pageSize, this.pageSize);
    this.eventsService.events.set(response.objects);
    this.totalState.set(response.meta.total);
    this.pageState.set(page);
  } catch {
    this.eventsService.eventStatus.set('error');
  } finally {
    this.eventsService.eventStatus.set('success');
  }
}
}
