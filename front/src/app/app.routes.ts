import { Routes } from '@angular/router';
import { MovieTvShowList } from './pages/movie-tv-show-list/movie-tv-show-list';
import { NotFound } from './pages/not-found/not-found';
import { Home } from './pages/home/home';
import { ActivityInternal } from './components/activity-internal/activity-internal';
import { MovieCategories } from './components/movie-categories/movie-categories';
import { MovieTypes } from './components/movie-types/movie-types';
import { ContentSuggestion } from './components/content-suggestion/content-suggestion';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'film-series', component: MovieTvShowList },

    {
    path: 'test', component: ActivityInternal,
  },
    {
    path: 'test2', component: MovieTypes,
  }, 

   {
    path: 'test3', component: MovieCategories,
  },

   {
    path: 'test4', component: ContentSuggestion,
  },
  { path: '**', component: NotFound },



];
