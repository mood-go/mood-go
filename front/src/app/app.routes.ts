import { Routes } from '@angular/router';
import { MovieTvShowList } from './pages/movie-tv-show-list/movie-tv-show-list';
import { NotFound } from './pages/not-found/not-found';
import { Home } from './pages/home/home';
import { ActivityInternal } from './components/activity-internal/activity-internal';
import { MovieCategories } from './components/movie-categories/movie-categories';
import { MovieTypes } from './components/movie-types/movie-types';
import { ContentSuggestion } from './components/content-suggestion/content-suggestion';
import { GeneralTermsOfUse } from './pages/general-terms-of-use/general-terms-of-use';
import { LegalNotice } from './pages/legal-notice/legal-notice';
import { Confidentiality } from './pages/confidentiality/confidentiality';
import { Accessibility } from './pages/accessibility/accessibility';
import { PageDetails } from './pages/page-details/page-details';
import { mediaDetailsResolver } from './resolvers/media-details-resolver';
import { EventNotFound } from './pages/event-not-found/event-not-found';
import { Login } from './pages/login/login';

export const routes: Routes = [
  { path: '', component: Home },
  {
    path: 'evenement/details/:type/:id',
    component: PageDetails,
    resolve: {
      mediaDetails: mediaDetailsResolver,
    },
  },
  { path: 'evenement/introuvable', component: EventNotFound },
  { path: 'film-series', component: MovieTvShowList },

    {
    path: 'test', component: ActivityInternal,
  },
    {
    path: 'movie', component: MovieTypes,
  }, 

   {
    path: 'popular', component: MovieCategories,
  },

    {
    path: 'now_playing', component: MovieCategories,
  },

    {
    path: 'top_rated', component: MovieCategories,
  },

    {
    path: 'upcoming', component: MovieCategories,
  },

   {
    path: 'suggestedMovieOrTVShow', component: ContentSuggestion,
  },
  { path: 'mentions-legales', component: LegalNotice },
  { path: 'connexion', component: Login },
  { path: 'cgu', component: GeneralTermsOfUse },
  { path: 'confidentialite', component: Confidentiality },
  { path: 'accessibilite', component: Accessibility },
  { path: 'page-introuvable', component: NotFound },
  { path: '**', component: NotFound },



];
