import { Component, input } from '@angular/core';
import { EventDetails } from '../../components/event-details/event-details';
import { Breadcrumb } from '../../components/breadcrumb/breadcrumb';
import { MediaDetails } from '../../models/movies-tv-book/media.model';

@Component({
  imports: [EventDetails, Breadcrumb],
  selector: 'app-page-details',
  styleUrl: './page-details.css',
  templateUrl: './page-details.html',
})
export class PageDetails {
  mediaDetails = input.required<MediaDetails>();
}
