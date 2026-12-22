import { ActivatedRouteSnapshot, RedirectCommand, ResolveFn, Router } from '@angular/router';
import { MediaDetails } from '../models/movies-tv-book/media.model';
import { inject } from '@angular/core';
import { MovieService } from '../services/intern-activity-list/movie.service';
import { TvShowService } from '../services/intern-activity-list/tv-show.service';
import { catchError, of } from 'rxjs';
import { MEDIA_TYPE_SLUG } from '../utils/media-type.utils';
import { BookService } from '../services/intern-activity-list/book.service';

export const mediaDetailsResolver: ResolveFn<MediaDetails> = (route: ActivatedRouteSnapshot) => {
  const router = inject(Router);
  const notFound = new RedirectCommand(router.parseUrl('/evenement/introuvable'));
  const movieService = inject(MovieService);
  const tvShowService = inject(TvShowService);
  const bookService = inject(BookService);
  const id = route.paramMap.get('id');
  const type = route.paramMap.get('type');
  if (!id || !type) {
    console.error('Un type ou un id est obligatoire.');
    return notFound;
  }

  switch (type) {
    case MEDIA_TYPE_SLUG.movie.slug:
      return movieService.getById(id).pipe(
        catchError((error) => {
          console.error(error);
          return of(notFound);
        }),
      );
    case MEDIA_TYPE_SLUG.tv.slug:
      return tvShowService.getById(id).pipe(
        catchError((error) => {
          console.error(error);
          return of(notFound);
        }),
      );
    case MEDIA_TYPE_SLUG.book.slug:
      return bookService.getById(id).pipe(
        catchError((error) => {
          console.error(error);
          return of(notFound);
        }),
      );
    default:
      return notFound;
  }
};
