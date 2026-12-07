import { Component, inject, input } from '@angular/core';
import { Event } from '../models/event.model';
import { EventService } from '../services/event.service.service';
@Component({
  imports: [],
  selector: 'app-event-card',
  styleUrl: './event-card.css',
  templateUrl: './event-card.html',
})
export class EventCard {
  events = input<Event>();
}
