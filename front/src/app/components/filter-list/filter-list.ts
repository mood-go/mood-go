import { Component, inject, computed, model } from '@angular/core';
import { Activity, Filter, filterDefault } from '../../models/filter.model';
import { GenreService } from '../../services/genre.service';
import { TvShowService } from '../../services/tv-show.service';
import { MovieService } from '../../services/movie.service';

@Component({
  imports: [],
  selector: 'app-filter-list',
  styleUrl: './filter-list.css',
  templateUrl: './filter-list.html',
})
export class FilterList {
  private genreService = inject(GenreService);
  private tvShowService = inject(TvShowService);
  private movieService = inject(MovieService);
  filter = model<Filter>(filterDefault);

  constructor() {
    this.applyFilter();
  }

  protected selectChoice(choice: Activity) {
    this.filter.update((el) => ({ ...el, activity: choice, typeGenre: [] }));
    this.applyFilter();
  }

  protected toggleGenre(id: number, checked: boolean) {
    if (checked) {
      this.filter.update((el) => ({ ...el, typeGenre: [...el.typeGenre, id] }));
    } else {
      this.filter.update((el) => ({
        ...el,
        typeGenre: el.typeGenre.filter((genreId) => genreId !== id),
      }));
    }
    this.applyFilter();
  }

  visibleGenre = computed(() => {
    return this.genreService.genres();
  });

  private applyFilter() {
    switch (this.filter().activity) {
      case 'tv':
        this.tvShowService.getWithFilter(this.filter());
        break;
      case 'movie':
        this.movieService.getWithFilter(this.filter());
        break;
    }
  }
}
