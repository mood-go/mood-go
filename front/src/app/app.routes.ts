import { Routes } from '@angular/router';
import { MovieTvShowList } from './pages/movie-tv-show-list/movie-tv-show-list';
import { NotFound } from './pages/not-found/not-found';
import { Home } from './pages/home/home';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'film-series', component: MovieTvShowList },
  { path: '**', component: NotFound },
];
