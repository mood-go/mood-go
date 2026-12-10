import { Component, inject, input, computed, signal } from '@angular/core';
import { TvShowService } from '../../services/tv-show.service';
import { Filter } from '../../models/filter.model';
import { MovieService } from '../../services/movie.service';
import { InternCard } from '../intern-card/intern-card';
@Component({
  imports: [InternCard],
  selector: 'app-intern-list',
  styleUrl: './intern-list.css',
  templateUrl: './intern-list.html',
})
export class InternList {
  private tvShowService = inject(TvShowService);
  private movieService = inject(MovieService);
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

  visibleFilteredSearch = computed(() => {
    switch (this.filter().activity) {
      case 'tv':
        return this.tvShowService.filtered();
      case 'movie':
        return this.movieService.filtered();
      case 'book':
        return [];
    }
  });
  loading = computed(() => {
    switch (this.filter().activity) {
      case 'tv':
        return this.tvShowService.filteringStatus() === 'loading';
      case 'movie':
        return this.movieService.filteringStatus() === 'loading';
      case 'book':
        return false;
    }
  });
}
