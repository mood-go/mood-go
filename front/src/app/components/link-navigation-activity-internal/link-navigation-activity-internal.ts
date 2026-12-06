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
   serviceStep = inject(ServiceStep);
  step = this.serviceStep.step;
  linkBack = signal<string>('Retour');
  linkStartOver = signal<string>('Recommencer');
  routerLinkTypes = "/types"
  routerLinkCategories = "/categories"
  routerLinkActivityInternal = "/activityInternal"
  routerLinkActivity = "/activity"
}
