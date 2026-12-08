import { Component, inject, computed, model } from '@angular/core';
import { Activity, Filter, filterDefault } from '../../models/filter.model';
import { GenreService } from '../../services/genre.service';
import { TvShowService } from '../../services/tv-show.service';
import { MovieService } from '../../services/movie.service';
import { MEDIA_TYPE_SLUG } from '../../utils/media-type.utils';
import { KeyValuePipe } from '@angular/common';

@Component({
  imports: [KeyValuePipe],
  selector: 'app-filter-list',
  styleUrl: './filter-list.css',
  templateUrl: './filter-list.html',
})
export class FilterList {
  private genreService = inject(GenreService);
  private tvShowService = inject(TvShowService);
  private movieService = inject(MovieService);
  filter = model<Filter>(filterDefault);
  protected mediaTypes = MEDIA_TYPE_SLUG;

  constructor() {
    this.applyFilter();
  }

  protected selectChoice(choice: Activity) {
    this.filter.update((el) => ({
      ...el,
      activity: choice,
      typeGenre: [],
      sortBy: filterDefault.sortBy,
    }));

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
    const genres = this.genreService.genres();
    const activity = this.filter().activity;
    const genreToKeep = MEDIA_TYPE_SLUG[activity].genreToKeep;

    if (!genreToKeep) {
      return genres;
    }

    const idsToKeep = genreToKeep.map((genre) => genre.id);
    return genres.filter((genre) => idsToKeep.includes(genre.id));
  });

  visibleSort = computed(() => MEDIA_TYPE_SLUG[this.filter().activity].sortOptions);

  protected selectSort(index: number) {
    const chosen = this.visibleSort()?.[index];
    if (!chosen) {
      return;
    }
    this.filter.update((el) => ({ ...el, sortBy: chosen.value }));
    this.applyFilter();
  }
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
