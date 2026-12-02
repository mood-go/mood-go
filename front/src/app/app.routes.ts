import { Routes } from '@angular/router';
import { MovieTvShowList } from './pages/movie-tv-show-list/movie-tv-show-list';
import { NotFound } from './pages/not-found/not-found';
import { Home } from './pages/home/home';
import { PageDetails } from './components/page-details/page-details';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'evenement/details/:type/:id',
    component: PageDetails,
  },
  { path: 'film-series', component: MovieTvShowList },
  { path: '**', component: NotFound },
];
