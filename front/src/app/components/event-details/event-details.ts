import { Component, input } from '@angular/core';
import { MediaDetails } from '../../models/media.model';

@Component({
  imports: [],
  selector: 'app-event-details',
  styleUrl: './event-details.css',
  templateUrl: './event-details.html',
})
export class EventDetails {
  mediaDetails = input.required<MediaDetails>();
}
