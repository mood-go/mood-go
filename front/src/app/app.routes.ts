import { Routes } from '@angular/router';
import { NotFound } from './pages/not-found/not-found';
import { Home } from './pages/home/home';
import { PageDetails } from './components/page-details/page-details';
import { mediaDetailsResolver } from './resolvers/media-details-resolver';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'evenement/details/:type/:id',
    component: PageDetails,
    resolve: {
      mediaDetails: mediaDetailsResolver,
    },
  },
  { path: 'film-series', component: MovieTvShowList },
  { path: 'page-introuvable', component: NotFound },
  { path: '**', component: NotFound },
];
