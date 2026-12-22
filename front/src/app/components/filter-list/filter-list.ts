import { effect, Component, inject, computed, model, signal } from '@angular/core';
import { Activity, Filter, filterDefault } from '../../models/movies-tv-book/filter.model';
import { GenreService } from '../../services/intern-activity-list/genre.service';
import { TvShowService } from '../../services/intern-activity-list/tv-show.service';
import { MovieService } from '../../services/intern-activity-list/movie.service';
import { BookService } from '../../services/intern-activity-list/book.service';
import { MEDIA_TYPE_SLUG } from '../../utils/media-type.utils';
import { KeyValuePipe } from '@angular/common';
import { Button } from '../button/button';
import { RouterLink } from '@angular/router';
import { Person } from '../../models/movies-tv-book/person.model';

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
  private bookService = inject(BookService);
  protected mediaTypes = MEDIA_TYPE_SLUG;
  search = signal<string>('');
  filter = model<Filter>(filterDefault);
  personSuggestions = signal<Person[]>([]);
  private searchTimer?: ReturnType<typeof setTimeout>;

  private currentYear = new Date().getFullYear();
  protected years = Array.from(
    { length: this.currentYear - 1949 },
    (_, index) => this.currentYear - index,
  );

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
      year: '',
      person: null,
    }));
    this.search.set('');
  }

  protected toggleGenre(id: string, checked: boolean) {
    if (checked) {
      const tvActivity = this.filter().activity === 'tv';
      this.filter.update((el) => ({
        ...el,
        typeGenre: [...el.typeGenre, id],
        pageNumber: 1,
        person: tvActivity ? null : el.person,
      }));
      // l'API Google book permet le cumul des genres/catégories et de la recherche
      if (this.filter().activity !== 'book') {
        this.search.set('');
      }
    } else {
      this.filter.update((el) => ({
        ...el,
        typeGenre: el.typeGenre.filter((genreId) => genreId !== id),
        pageNumber: 1,
      }));
    }
  }

  visibleGenre = computed(() => MEDIA_TYPE_SLUG[this.filter().activity].genreToKeep);

  visibleSort = computed(() => MEDIA_TYPE_SLUG[this.filter().activity].sortOptions);

  protected selectSort(index: number) {
    const chosen = this.visibleSort()?.[index];
    if (!chosen) {
      return;
    }
    const tvActivity = this.filter().activity === 'tv';

    this.filter.update((el) => ({
      ...el,
      sortBy: chosen.value,
      pageNumber: 1,
      person: tvActivity ? null : el.person,
    }));
    // l'API Google book permet le cumul des genres/catégories et de la recherche
    if (this.filter().activity !== 'book') {
      this.search.set('');
    }
  }

  protected selectYear(year: string) {
    const tvActivity = this.filter().activity === 'tv';
    this.filter.update((el) => ({
      ...el,
      year: year,
      pageNumber: 1,
      person: tvActivity ? null : el.person,
    }));
    // Recherche par Année pour les livre a developper ensuite
    if (this.filter().activity !== 'book') {
      this.search.set('');
    }
  }

  onSubmit(value: string): void {
    this.search.set(value);
    // l'API Google book permet le cumul des genres/catégories et de la recherche
    if (this.filter().activity === 'book') {
      this.filter.update((el) => ({ ...el, pageNumber: 1 }));
    } else {
      this.filter.update((el) => ({
        ...el,
        sortBy: filterDefault.sortBy,
        typeGenre: [],
        pageNumber: 1,
        person: null,
      }));
    }
  }

  private applyFilter() {
    switch (this.filter().activity) {
      case 'tv': {
        const person = this.filter().person;
        if (this.search() !== '') {
          this.tvShowService.getBySearch(this.search(), this.filter().pageNumber);
        } else if (person) {
          this.tvShowService.getByPerson(person.id);
        } else {
          this.tvShowService.getWithFilter(this.filter());
        }
        break;
      }
      case 'movie':
        this.search() === ''
          ? this.movieService.getWithFilter(this.filter())
          : this.movieService.getBySearch(this.search(), this.filter().pageNumber);
        break;
      case 'book':
        this.bookService.getWithFilter(this.filter(), this.search());
        break;
    }
  }
  loading = computed(() => {
    if (this.genreService.genreStatus() === 'loading') {
      return true;
    }
    return false;
  });

  onPersonInput(choice: string) {
    if (choice === '') {
      this.filter.update((el) => ({ ...el, person: null, pageNumber: 1 }));
      return;
    }

    const chosen = this.personSuggestions().find((person) => person.name === choice);
    if (chosen) {
      const tvActivity = this.filter().activity === 'tv';
      this.filter.update((el) => ({
        ...el,
        person: { id: chosen.id, name: chosen.name },
        typeGenre: tvActivity ? [] : el.typeGenre,
        sortBy: tvActivity ? filterDefault.sortBy : el.sortBy,
        year: tvActivity ? '' : el.year,
        pageNumber: 1,
      }));
      this.search.set('');
      return;
    }

    clearTimeout(this.searchTimer);
    this.searchTimer = setTimeout(async () => {
      const persons = await this.movieService.getBySearchPerson(choice);
      this.personSuggestions.set(persons);
    }, 300);
  }
}
