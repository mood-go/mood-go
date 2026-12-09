import { Component, signal, input, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceStep } from '../../services/service-step';

@Component({
  imports: [RouterLink],
  selector: 'app-link-navigation-activity-internal',
  styleUrl: './link-navigation-activity-internal.css',
  templateUrl: './link-navigation-activity-internal.html',
})
export class LinkNavigationActivityInternal {
 private serviceStep = inject(ServiceStep);
  step = this.serviceStep.step;
  choiceCategory = this.serviceStep.choiceCategory;
  linkBack = signal<string>('Retour');
  linkStartOver = signal<string>('Recommencer');
  linkNext = signal<string>('Suivant');
  routerLinkTypes = "/types"
  routerLinkCategories = "/categories"
  routerLinkOriginCountries = "/originCountries"
  routerLinkActivityInternal = "/activityInternal"
  routerLinkActivity = "/activity"
  routerLinkSuggestion = "/suggestedMovieOrTVShow"
}
