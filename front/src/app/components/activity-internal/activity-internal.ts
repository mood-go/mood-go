import { Component, inject, signal } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
import { SelectLink } from '../select-link/select-link';
import { ActivityInt } from '../../models/movieAndTvShow.model'
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';
import { StepProgress } from '../step-progress/step-progress';
@Component({
  imports: [StepProgress, SelectLink, LinkNavigationActivityInternal],
  selector: 'app-activity-internal',
  styleUrl: './activity-internal.css',
  templateUrl: './activity-internal.html',
})
export class ActivityInternal {

  private serviceStep = inject(ServiceStep);
  private choiceActivityInternal = this.serviceStep.choiceActivityInternal;


  constructor() {
       // Nouveau parcours : on efface les choix du parcours précédent
  this.serviceStep.choiceType.set('');
  this.serviceStep.choiceCategory.set([]);
  this.serviceStep.choiceCountry.set('');
  this.serviceStep.suggestion.set(null);
  this.serviceStep.messageError.set('');
  this.serviceStep.loading.set('Chargement en cours');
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
