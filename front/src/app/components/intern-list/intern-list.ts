import { Component, inject, input, computed } from '@angular/core';
import { TvShowService } from '../../services/intern-activity-list/tv-show.service';
import { Filter } from '../../models/movies-tv-book/filter.model';
import { MovieService } from '../../services/intern-activity-list/movie.service';
import { InternCard } from '../intern-card/intern-card';
import { BookService } from '../../services/intern-activity-list/book.service';
@Component({
  imports: [InternCard],
  selector: 'app-intern-list',
  styleUrl: './intern-list.css',
  templateUrl: './intern-list.html',
})
export class InternList {
  private tvShowService = inject(TvShowService);
  private movieService = inject(MovieService);
  private bookService = inject(BookService);

  filter = input.required<Filter>();

  visibleFilteredMedia = computed(() => {
    switch (this.filter().activity) {
      case 'tv':
        return this.tvShowService.filtered();
      case 'movie':
        return this.movieService.filtered();
      case 'book':
        return this.bookService.filtered();
    }
  });

  loading = computed(() => {
    switch (this.filter().activity) {
      case 'tv':
        return this.tvShowService.filteringStatus() === 'loading';
      case 'movie':
        return this.movieService.filteringStatus() === 'loading';
      case 'book':
        return this.bookService.filteringStatus() === 'loading';
    }
  });
}
