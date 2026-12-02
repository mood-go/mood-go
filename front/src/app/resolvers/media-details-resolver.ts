import {
  ActivatedRouteSnapshot,
  RedirectCommand,
  ResolveFn,
  Router,
} from '@angular/router';
import { MediaDetails } from '../models/media.model';
import { inject } from '@angular/core';
import { MovieService } from '../services/movie.service';
import { TvShowService } from '../services/tv-show.service';
import { catchError, of } from 'rxjs';

export const mediaDetailsResolver: ResolveFn<MediaDetails> = (
  route: ActivatedRouteSnapshot,
) => {
  const router = inject(Router);
  const notFound = new RedirectCommand(router.parseUrl('/page-introuvable'));
  const movieService = inject(MovieService);
  const tvShowService = inject(TvShowService);
  const id = route.paramMap.get('id');
  const type = route.paramMap.get('type');
  if (!id || !type) {
    console.error('Un type ou un id est obligatoire.');
    return notFound;
  }

  switch (type) {
    case 'film':
      return movieService.getById(id).pipe(
        catchError((error) => {
          console.error(error);
          return of(notFound);
        }),
      );
    // case 'serie':
    // return tvShowService.getById(id).pipe(
    //   catchError((error) => {
    //     console.error(error);
    //     return of(new RedirectCommand(router.parseUrl('page-introuvable')));
    //   }),
    // );
    default:
      return notFound;
  }
};
