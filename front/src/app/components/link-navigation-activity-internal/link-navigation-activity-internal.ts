import { Component, signal, input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceStep } from '../../services/service-step.service';
import { Button } from '../button/button';

@Component({
  imports: [RouterLink, Button],
  selector: 'app-link-navigation-activity-internal',
  styleUrl: './link-navigation-activity-internal.css',
  templateUrl: './link-navigation-activity-internal.html',
})
export class LinkNavigationActivityInternal {
  private serviceStep = inject(ServiceStep);
  step = this.serviceStep.step;
  page = this.serviceStep.page;
  numberPages = this.serviceStep.numberPages;
  choiceCategory = this.serviceStep.choiceCategory;
  linkBack = signal<string>('Retour');
  linkStartOver = signal<string>('Recommencer');
  linkNext = signal<string>('Suivant');
  routerLinkTypes = "/types"
  routerLinkCategories = "/categories"
  routerLinkOriginCountries = "/pays-origine"
  routerLinkActivityInternal = "/activite-interieure"
  routerLinkActivity = "/activity"
  routerLinkSuggestion = "/suggestion-film-ou-tvshow"
}
