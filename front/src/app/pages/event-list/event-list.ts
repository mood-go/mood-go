import { Component, computed, effect, inject, signal } from '@angular/core';
import { EventService } from '../../services/event.service.service';
import { Event } from '../../models/event.model';
import { EventCard } from '../../event-card/event-card';
import { EventStoreService } from '../../services/event-store.service';

@Component({
  imports: [EventCard],
  selector: 'app-event-list',
  styleUrl: './event-list.css',
  templateUrl: './event-list.html',
})
export class EventList {

   private readonly eventService = inject(EventService);
   private readonly eventStore = inject(EventStoreService);

  events = this.eventService.events();

  loading = this.eventService.eventStatus;
  error = this.eventService.eventStatus;


 constructor() {
    this.eventService.getAllByevents();
          

    effect(() => {
  console.log(this.eventService.getAllByevents());

      
    });
  };
  readonly pageSize = 6;
private readonly pageState = signal(0); // la page affichée, comptée à partir de 0
private readonly totalState = signal(0); // le nombre de produits chez DummyJSON
readonly page = this.pageState.asReadonly();
readonly pageCount = computed(() => Math.ceil(this.totalState() / this.pageSize));


}
