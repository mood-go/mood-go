import { Component, computed, effect, inject } from '@angular/core';
import { EventService } from '../../services/event.service.service';
import { Event } from '../../models/event.model';
import { EventCard } from '../../event-card/event-card';

@Component({
  imports: [EventCard],
  selector: 'app-event-list',
  styleUrl: './event-list.css',
  templateUrl: './event-list.html',
})
export class EventList {

   private readonly eventService = inject(EventService);

  events = this.eventService.events();

  loading = this.eventService.eventStatus;
  error = this.eventService.eventStatus;


 constructor() {
    this.eventService.getAllByevents();
          

    effect(() => {
  console.log(this.eventService.getAllByevents());

      
    });
  };
}
