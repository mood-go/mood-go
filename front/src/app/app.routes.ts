import { Routes } from '@angular/router';
import { NotFound } from './pages/not-found/not-found';
import { Home } from './pages/home/home';
import { InternActivity } from './pages/intern-activity/intern-activity';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'activites-interieur', component: InternActivity },
  { path: '**', component: NotFound },
];
