import { Component, input } from '@angular/core';
import { EventDetails } from '../event-details/event-details';
import { Breadcrumb } from '../breadcrumb/breadcrumb';
import { MediaDetails } from '../../models/media.model';

@Component({
  imports: [EventDetails, Breadcrumb],
  selector: 'app-page-details',
  styleUrl: './page-details.css',
  templateUrl: './page-details.html',
})
export class PageDetails {
  type = input();
  id = input.required<string>();
  mediaDetails = input.required<MediaDetails>();
}
