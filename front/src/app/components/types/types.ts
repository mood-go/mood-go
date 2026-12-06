import { Component, inject, signal, input, effect } from '@angular/core';
import { ServiceStep } from '../../services/service-step';
import { SelectLink } from '../select-link/select-link';
import { type } from '../../models/movieAndTvShow.model';
import { Categories } from '../movie-categories/categories';
import { RouterLink } from '@angular/router';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';

@Component({
  imports: [SelectLink, RouterLink, LinkNavigationActivityInternal],
  selector: 'app-types',
  styleUrl: './types.css',
  templateUrl: './types.html',
})
export class Types {

  

  serviceStep = inject(ServiceStep);
  step = this.serviceStep.step;
  choiceActivityInternal = this.serviceStep.choiceActivityInternal;

  choiceType = this.serviceStep.choiceType;


  types = signal<type[]>([]);

  constructor() {
    this.step.set('2 sur 3')
   this.loadTypes();

}


  movieTypes: type[] = [{ nameType: "Films actuellement", methodeType: this.nowPlaying.bind(this), routerLink: "movieCategories" },
  {
    nameType: "Film populaires", methodeType: this.popular.bind(this), routerLink: "/Categories"
  },
  {
    nameType: "Films les mieux notés", methodeType: this.topRated.bind(this), routerLink: "/Categories"
  },
  {
    nameType: "Prochaines sorties", methodeType: this.upComing.bind(this), routerLink: "/Categories"
  }
  ]

  tvTypes = [];


  loadTypes(): void {
    if (this.choiceActivityInternal() === 'movie') {
      this.types.set(this.movieTypes)
    }
    else if (this.choiceActivityInternal() === 'tv') {
      this.types.set(this.tvTypes)
    }
  }


  nowPlaying() {
    this.choiceType.set("now_playing");

  };

  popular() {
    this.choiceType.set("popular");
  };

  topRated() {
    this.choiceType.set("top_rated");

  }

  upComing() {
    this.choiceType.set("upcoming");
  }


}
