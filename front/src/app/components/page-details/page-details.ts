import { Component, computed, inject, input, signal } from '@angular/core';
import { EventDetails } from '../event-details/event-details';
import { Breadcrumb } from '../breadcrumb/breadcrumb';
import { MovieService } from '../../services/movie.service';
import { MovieDetails } from '../../models/movie.model';
import { TvShowService } from '../../services/tv-show.service';

@Component({
  imports: [EventDetails, Breadcrumb],
  selector: 'app-page-details',
  styleUrl: './page-details.css',
  templateUrl: './page-details.html',
})
export class PageDetails {
  private readonly movieService = inject(MovieService);
  private readonly tvShowService = inject(TvShowService);

  type = input();
  id = input.required<string>();
}
