import { Component, inject, computed, signal } from '@angular/core';
import { JsonPipe } from '@angular/common';
import { Activity, Filter, filterDefault } from '../../models/filter.model';
import { GenreService } from '../../services/genre.service';
import { TvShowService } from '../../services/tv-show.service';

@Component({
  imports: [JsonPipe],
  selector: 'app-filter-list',
  styleUrl: './filter-list.css',
  templateUrl: './filter-list.html',
})
export class FilterList {
  genreService = inject(GenreService);
  filter = signal<Filter>(filterDefault);
  tvShowService = inject(TvShowService);
  //a mettre dans le service
  constructor() {
    this.genreService.getGenres(this.filter().activity);
  }

  selectChoice(choice: Activity) {
    this.filter.update((el) => ({ ...el, activity: choice }));
    this.applyFilter();
  }

  toggleGenre(id: number, checked: boolean) {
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
  private applyFilter() {
    this.tvShowService.getWithFilter(this.filter());
  }
  visibleGenre = computed(() => {
    const genre = this.genreService.genres();
    return genre;
  });
}
