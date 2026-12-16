import { Component, computed, inject, signal } from '@angular/core';
import { InternList } from '../../components/intern-list/intern-list';
import { FilterList } from '../../components/filter-list/filter-list';
import { Filter, filterDefault } from '../../models/filter.model';
import { Pagination } from '../../components/pagination/pagination';
import { TvShowService } from '../../services/tv-show.service';
import { MovieService } from '../../services/movie.service';
import { BookService } from '../../services/book.service';
@Component({
  imports: [InternList, FilterList, Pagination],
  selector: 'app-intern-activity',
  styleUrl: './intern-activity.css',
  templateUrl: './intern-activity.html',
})
export class InternActivity {
  private tvShowService = inject(TvShowService);
  private movieService = inject(MovieService);
  private bookService = inject(BookService);
  filter = signal<Filter>(filterDefault);

  pageCount = computed(() => {
    switch (this.filter().activity) {
      case 'tv':
        return this.tvShowService.totalPages();
      case 'movie':
        return this.movieService.totalPages();
      case 'book':
        return this.bookService.totalPages();
    }
  });

  protected changePage(page: number) {
    this.filter.update((el) => ({ ...el, pageNumber: page }));
  }
}
