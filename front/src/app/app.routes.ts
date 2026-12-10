import { Routes } from '@angular/router';
import { NotFound } from './pages/not-found/not-found';
import { Home } from './pages/home/home';
import { EventList } from './pages/event-list/event-list';
import { GeneralTermsOfUse } from './pages/general-terms-of-use/general-terms-of-use';
import { LegalNotice } from './pages/legal-notice/legal-notice';
import { Confidentiality } from './pages/confidentiality/confidentiality';
import { Accessibility } from './pages/accessibility/accessibility';
import { PageDetails } from './pages/page-details/page-details';
import { mediaDetailsResolver } from './resolvers/media-details-resolver';
import { InternActivity } from './pages/intern-activity/intern-activity';
import { EventNotFound } from './pages/event-not-found/event-not-found';
import { Login } from './pages/login/login';
import { Favorites } from './pages/favorites/favorites';
import { OutdoorDetails } from './pages/outdoor-details/outdoor-details';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'events', component: EventList },
  { path: 'activites-interieur', component: InternActivity },
  {path: 'activites-exterieures', component: EventList},
  {
    path: 'evenement/details/:type/:id',
    component: PageDetails,
    resolve: {
      mediaDetails: mediaDetailsResolver,
    },
  },
  { path: 'favoris', component: Favorites },
  { path: 'evenement/introuvable', component: EventNotFound },
  { path: 'film-series', component: InternActivity },
  // TODO : à modifier avec le bon path '.../:type/:id'
  { path: 'exterieur/details/todo-modifs', component: OutdoorDetails },
  { path: 'mentions-legales', component: LegalNotice },
  { path: 'connexion', component: Login },
  { path: 'cgu', component: GeneralTermsOfUse },
  { path: 'confidentialite', component: Confidentiality },
  { path: 'accessibilite', component: Accessibility },
  { path: 'page-introuvable', component: NotFound },
  { path: '**', component: NotFound },
  
];
