import { Routes } from '@angular/router';
import { NotFound } from './pages/not-found/not-found';
import { Home } from './pages/home/home';
import { ActivityInternal } from './components/activity-internal/activity-internal';
import { Categories } from './components/categories/categories';
import { Types } from './components/types/types';
import { ContentSuggestion } from './components/content-suggestion/content-suggestion';
import { EventList } from './pages/event-list/event-list';
import { GeneralTermsOfUse } from './pages/general-terms-of-use/general-terms-of-use';
import { LegalNotice } from './pages/legal-notice/legal-notice';
import { Confidentiality } from './pages/confidentiality/confidentiality';
import { Accessibility } from './pages/accessibility/accessibility';
import { PageDetails } from './pages/page-details/page-details';
import { mediaDetailsResolver } from './resolvers/media-details-resolver';
import { InternActivity } from './pages/intern-activity/intern-activity';
import { EventNotFound } from './pages/event-not-found/event-not-found';
import { Login } from './pages/Auth-login/login/login';
import { OriginCountries } from './components/origin-countries/origin-countries';
import { Favorites } from './pages/favorites/favorites';
import { Profile } from './pages/profile/profile';
import { Register } from './pages/Auth-login/register/register';
import { PersonalCalendar } from './pages/personal-calendar/personal-calendar';
import { Dahsboard } from './pages/dahsboard/dahsboard';
import { Groups } from './pages/groups/groups';
import { DashboardLayout } from './layout/dashboard-layout/dashboard-layout';
import { ConnectedLayout } from './layout/connected-layout/connected-layout';
import { authGuard } from './guard/Auth-login/auth-guard';
import { OutdoorDetails } from './pages/outdoor-details/outdoor-details';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'events', component: EventList },
  { path: 'activites-interieures', component: InternActivity },
  { path: 'activites-exterieures', component: EventList },
  { path: 'activites-exterieures/:id', component: OutdoorDetails },
  {
    path: 'evenement/details/:type/:id',
    component: PageDetails,
    resolve: {
      mediaDetails: mediaDetailsResolver,
    },
  },
  { path: 'connexion', component: Login },
  { path: 'inscription', component: Register },
  {
    path: 'tableau-de-bord',
    component: DashboardLayout,
    canActivate: [authGuard],
    children: [{ path: '', component: Dahsboard }],
  },
  {
    path: '',
    component: ConnectedLayout,
    canActivate: [authGuard],
    children: [
      { path: 'profil', component: Profile },
      { path: 'favoris', component: Favorites },
      { path: 'groupes', component: Groups },
      { path: 'calendrier', component: PersonalCalendar },
    ],
  },

  { path: 'evenement/introuvable', component: EventNotFound },
  {
    path: 'trouver-activite-interieure',
    component: ActivityInternal,
  },
  {
    path: 'types',
    component: Types,
  },
  {
    path: 'categories',
    component: Categories,
  },
  {
    path: 'pays-origine',
    component: OriginCountries,
  },
  {
    path: 'suggestion-film-ou-serie',
    component: ContentSuggestion,
  },
  { path: 'mentions-legales', component: LegalNotice },
  { path: 'cgu', component: GeneralTermsOfUse },
  { path: 'confidentialite', component: Confidentiality },
  { path: 'accessibilite', component: Accessibility },
  { path: 'page-introuvable', component: NotFound },
  { path: '**', component: NotFound },
];
