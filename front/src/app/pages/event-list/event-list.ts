import { Component, computed, inject } from '@angular/core';
import { EventService } from '../../services/event.service.service';
import { Event } from '../../models/event.model';

@Component({
  imports: [],
  selector: 'app-event-list',
  styleUrl: './event-list.css',
  templateUrl: './event-list.html',
})
export class EventList {

   private readonly eventService = inject(EventService);

  events = this.eventService.trending();

  loading = this.eventService.trendingStatus;
  error = this.eventService.trendingStatus;

constructor() {
    this.eventService.getAllByTrending();
  };
 
}
