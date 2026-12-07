import { Component, computed, effect, inject } from '@angular/core';
import { EventService } from '../../services/event.service.service';
import { Event } from '../../models/event.model';
import { JsonPipe } from '@angular/common';
@Component({
  imports: [JsonPipe],
  selector: 'app-event-list',
  styleUrl: './event-list.css',
  templateUrl: './event-list.html',
})
export class EventList {

   private readonly eventService = inject(EventService);

  events = this.eventService.trending();

  loading = this.eventService.eventStatus;
  error = this.eventService.eventStatus;

constructor() {
    this.eventService.getAllByTrending();
    effect(() => {
      const events = this.eventService.trending();
      if (events?.length) {
        console.log(events[0].takesPlaceAt);
      }
    });
  };
 
}
