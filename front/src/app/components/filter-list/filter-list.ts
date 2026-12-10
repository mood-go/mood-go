import { effect, Component, inject, computed, model, signal } from '@angular/core';
import { Activity, Filter, filterDefault } from '../../models/filter.model';
import { GenreService } from '../../services/genre.service';
import { TvShowService } from '../../services/tv-show.service';
import { MovieService } from '../../services/movie.service';
import { MEDIA_TYPE_SLUG } from '../../utils/media-type.utils';
import { KeyValuePipe } from '@angular/common';
import { Button } from '../button/button';
import { RouterLink } from '@angular/router';

@Component({
  imports: [KeyValuePipe, Button, RouterLink],
  selector: 'app-filter-list',
  styleUrl: './filter-list.css',
  templateUrl: './filter-list.html',
})
export class FilterList {
  private genreService = inject(GenreService);
  private tvShowService = inject(TvShowService);
  private movieService = inject(MovieService);
  protected mediaTypes = MEDIA_TYPE_SLUG;
  search = signal<string>('');
  filter = model<Filter>(filterDefault);

  constructor() {
    effect(() => {
      this.applyFilter();
    });
  }

  protected selectChoice(choice: Activity) {
    this.filter.update((el) => ({
      ...el,
      activity: choice,
      typeGenre: [],
      sortBy: filterDefault.sortBy,
      pageNumber: 1,
    }));
    this.search.set('');
  }

  protected toggleGenre(id: number, checked: boolean) {
    if (checked) {
      this.filter.update((el) => ({ ...el, typeGenre: [...el.typeGenre, id], pageNumber: 1 }));
      this.search.set('');
    } else {
      this.filter.update((el) => ({
        ...el,
        typeGenre: el.typeGenre.filter((genreId) => genreId !== id),
        pageNumber: 1,
      }));
    }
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
    this.filter.update((el) => ({ ...el, sortBy: chosen.value, pageNumber: 1 }));
    this.search.set('');
  }

  onSubmit(value: string): void {
    this.search.set(value);
    this.filter.update((el) => ({
      ...el,
      sortBy: filterDefault.sortBy,
      typeGenre: [],
      pageNumber: 1,
    }));
  }

  private applyFilter() {
    switch (this.filter().activity) {
      case 'tv':
        this.search() === ''
          ? this.tvShowService.getWithFilter(this.filter())
          : this.tvShowService.getBySearch(this.search(), this.filter().pageNumber);
        break;
      case 'movie':
        this.search() === ''
          ? this.movieService.getWithFilter(this.filter())
          : this.movieService.getBySearch(this.search(), this.filter().pageNumber);

        break;
    }
  }
  loading = computed(() => {
    if (this.genreService.genreStatus() === 'loading') {
      return true;
    }
    return false;
  });
}
