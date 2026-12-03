import { Component, inject, signal, computed } from '@angular/core';
import { TvShow } from '../../models/tvShow.model';
import { TvShowService } from '../../services/tv-show.service';
import { Filter, filterDefault } from '../../models/filter.model';
import { GenreService } from '../../services/genre.service';
import { InternCard } from '../intern-card/intern-card';

@Component({
  imports: [InternCard],
  selector: 'app-intern-list',
  styleUrl: './intern-list.css',
  templateUrl: './intern-list.html',
})
export class InternList {
  tvShowApi = inject(TvShowService);
  trending = signal<TvShow[]>([]);
  genreService = inject(GenreService);
  mediaGenre = this.genreService.genres();
  filter = signal<Filter>(filterDefault);

  constructor() {
    this.tvShowApi.getWithFilter(this.filter());
  }

  visibleFilteredMedia = computed(() => {
    const filteredMedia = this.tvShowApi.filtered();
    return filteredMedia;
  });
}
