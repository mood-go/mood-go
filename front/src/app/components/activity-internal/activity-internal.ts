import { Component, inject, signal } from '@angular/core';
import { ServiceStep } from '../../services/service-step';
import { SelectLink } from '../select-link/select-link';
import {ActivityInt } from '../../models/movieAndTvShow.model'
import { RouterLink } from '@angular/router';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';
@Component({
  imports: [SelectLink, RouterLink, LinkNavigationActivityInternal],
  selector: 'app-activity-internal',
  styleUrl: './activity-internal.css',
  templateUrl: './activity-internal.html',
})
export class ActivityInternal {

 serviceStep = inject(ServiceStep);
  step = this.serviceStep.step;
  choiceActivityInternal = this.serviceStep.choiceActivityInternal;
 

  constructor(){
     this.step.set('1 sur 3')
  }
 activityInternal: ActivityInt[] = [
  {
    nameActivityInternal: 'Livre',
    methode: this.choiceBook.bind(this),
    routerLink: '/types'
  },
  {
    nameActivityInternal: 'Film',
    methode: this.choiceMovie.bind(this),
    routerLink: '/types'
  },
  {
    nameActivityInternal: 'Série',
    methode: this.choiceTv.bind(this),
    routerLink: '/types'
  }
];
 choiceBook(){
  this.choiceActivityInternal.set('book');
 }


  choiceMovie(){
  this.choiceActivityInternal.set('movie');
 }


  choiceTv(){
  this.choiceActivityInternal.set('tv');
 }



}
