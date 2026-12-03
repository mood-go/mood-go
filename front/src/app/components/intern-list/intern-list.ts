import { Component, inject, input, computed } from '@angular/core';
import { TvShowService } from '../../services/tv-show.service';
import { Activity, Filter } from '../../models/filter.model';
import { InternCard } from '../intern-card/intern-card';
import { MovieService } from '../../services/movie.service';

@Component({
  imports: [InternCard],
  selector: 'app-intern-list',
  styleUrl: './intern-list.css',
  templateUrl: './intern-list.html',
})
export class InternList {
  tvShowService = inject(TvShowService);
  movieService = inject(MovieService);
  filter = input.required<Filter>();

  visibleFilteredMedia = computed(() => {
    switch (this.filter().activity) {
      case 'tv':
        return this.tvShowService.filtered();
      case 'movie':
        return this.movieService.filtered();
      case 'book':
        return [];
    }
  });
}
