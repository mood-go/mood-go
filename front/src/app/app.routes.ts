import { Routes } from '@angular/router';
import { MovieTvShowList } from './pages/movie-tv-show-list/movie-tv-show-list';
import { NotFound } from './pages/not-found/not-found';
import { Home } from './pages/home/home';
import { GeneralTermsOfUse } from './components/general-terms-of-use/general-terms-of-use';
import { LegalNotice } from './components/legal-notice/legal-notice';
import { Confidentiality } from './components/confidentiality/confidentiality';
import { Accessibility } from './components/accessibility/accessibility';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'film-series', component: MovieTvShowList },
  { path: 'mentions-legales', component: LegalNotice },
  { path: 'cgu', component: GeneralTermsOfUse },
  { path: 'confidentialite', component: Confidentiality },
  { path: 'accessibilite', component: Accessibility },
  { path: '**', component: NotFound },
];
