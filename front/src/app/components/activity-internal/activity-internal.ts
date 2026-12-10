import { Component, inject, signal } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
import { SelectLink } from '../select-link/select-link';
import { ActivityInt } from '../../models/movieAndTvShow.model'
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';
@Component({
  imports: [SelectLink, LinkNavigationActivityInternal],
  selector: 'app-activity-internal',
  styleUrl: './activity-internal.css',
  templateUrl: './activity-internal.html',
})
export class ActivityInternal {

  private serviceStep = inject(ServiceStep);
  protected step = this.serviceStep.step;
  numberPages = this.serviceStep.numberPages;
  page = this.serviceStep.page
  private choiceActivityInternal = this.serviceStep.choiceActivityInternal;


  constructor() {
    this.page.set(0);
    this.step.set(`${this.page() + 1} sur ${this.numberPages().length}`);
    this.page.set(1);
  }
  activityInternal: ActivityInt[] = [
    {
      nameActivityInternal: 'Livre',
      method: this.choiceBook.bind(this),
      routerLink: '/types'
    },
    {
      nameActivityInternal: 'Film',
      method: this.choiceMovie.bind(this),
      routerLink: '/types'
    },
    {
      nameActivityInternal: 'Série',
      method: this.choiceTv.bind(this),
      routerLink: '/types'
    }
  ];
  choiceBook() {
    this.choiceActivityInternal.set('book');
  }


  choiceMovie() {
    this.choiceActivityInternal.set('movie');
  }


  choiceTv() {
    this.choiceActivityInternal.set('tv');
  }



}
