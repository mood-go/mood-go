import { Component, inject, signal, input, effect } from '@angular/core';
import { ServiceStep } from '../../services/service-step';
import { SelectLink } from '../select-link/select-link';
import { Type } from '../../models/movieAndTvShow.model';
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

  private serviceStep = inject(ServiceStep);
  step = this.serviceStep.step;
  private choiceActivityInternal = this.serviceStep.choiceActivityInternal;
  private choiceType = this.serviceStep.choiceType;
  protected types = signal<Type[]>([]);

  constructor() {
    this.step.set('2 sur 4')
    this.loadTypes();

  }


  movieTypes: Type[] = [{ nameType: "Films actuellement", valueChoiceType: "now_playing", routerLink: "/categories" },
  {
    nameType: "Film populaires", valueChoiceType: "popular", routerLink: "/categories"
  },
  {
    nameType: "Films les mieux notés", valueChoiceType: "top_rated", routerLink: "/categories"
  },
  {
    nameType: "Prochaines sorties", valueChoiceType: "upcoming", routerLink: "/categories"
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


  methodFor(valuechoiceType: string): () => void {
    return () => this.toggleType(valuechoiceType);
  }

  toggleType(valuechoiceType: string) {
    this.choiceType.set(valuechoiceType);
  };

}
