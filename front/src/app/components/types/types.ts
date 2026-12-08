import { Component, inject, signal, input, effect } from '@angular/core';
import { ServiceStep } from '../../services/service-step';
import { SelectLink } from '../select-link/select-link';
import { type } from '../../models/movieAndTvShow.model';
import { Categories } from '../categories/categories';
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
    this.step.set('2 sur 4')
    this.loadTypes();

  }


  movieTypes: type[] = [{ nameType: "Films actuellement", methodType: this.nowPlaying.bind(this), routerLink: "/categories" },
  {
    nameType: "Film populaires", methodType: this.popular.bind(this), routerLink: "/categories"
  },
  {
    nameType: "Films les mieux notés", methodType: this.topRated.bind(this), routerLink: "/categories"
  },
  {
    nameType: "Prochaines sorties", methodType: this.upComing.bind(this), routerLink: "/categories"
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
