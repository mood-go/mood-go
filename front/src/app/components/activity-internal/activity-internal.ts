import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ServiceStep } from '../../services/service-step';
import { SelectLink } from '../select-link/select-link';
@Component({
  imports: [SelectLink, RouterLink],
  selector: 'app-activity-internal',
  styleUrl: './activity-internal.css',
  templateUrl: './activity-internal.html',
})
export class ActivityInternal {

 serviceStep = inject(ServiceStep);
  choiceActivityInternal = this.serviceStep.choiceActivityInternal;
 
 activityInternal = [{nameActivityInternal: 'Livre', methode: this.choiceBook.bind(this) ,  routerLink: '/book'}, {nameActivityInternal: 'Film', methode: this.choiceMovie.bind(this), routerLink: '/movie'} , {nameActivityInternal: 'Série', methode: this.choiceTv.bind(this), routerLink: '/tv'}]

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
