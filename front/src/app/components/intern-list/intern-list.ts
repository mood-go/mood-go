import { Component, inject, signal, computed } from '@angular/core';
import { TvShow } from '../../models/tvShow.model';
import { TvShowService } from '../../services/tv-show.service';
import { InternCard } from '../intern-card/intern-card';
import { Activity } from '../../models/filter.model';
import { GenreService } from '../../services/genre.service';

@Component({
  imports: [InternCard],
  selector: 'app-intern-list',
  styleUrl: './intern-list.css',
  templateUrl: './intern-list.html',
})
export class InternList {
  tvShowApi = inject(TvShowService);
  trending = signal<TvShow[]>([]);

  constructor() {
    this.tvShowApi.getAllByTrending();
  }

  visibleTvShow = computed(() => {
    const tvShow = this.tvShowApi.trending();
    return tvShow;
  });
}
