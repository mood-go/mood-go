import { Component, inject, signal, input, effect } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
import { SelectLink } from '../select-link/select-link';
import { Type } from '../../models/movieAndTvShow.model';
import { Categories } from '../categories/categories';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';

import { StepProgress } from '../step-progress/step-progress';
@Component({
  imports: [StepProgress, SelectLink, LinkNavigationActivityInternal],
  selector: 'app-types',
  styleUrl: './types.css',
  templateUrl: './types.html',
})
export class Types {
  private serviceStep = inject(ServiceStep);
  private choiceActivityInternal = this.serviceStep.choiceActivityInternal;
  private choiceType = this.serviceStep.choiceType;
  protected types = signal<Type[]>([]);

  constructor() {
    this.loadTypes();
  }

  movieTypes: Type[] = [
    { nameType: 'Films actuellement', valueChoiceType: 'now_playing', routerLink: '/categories' },
    {
      nameType: 'Film populaires',
      valueChoiceType: 'popular',
      routerLink: '/categories',
    },
    {
      nameType: 'Films les mieux notés',
      valueChoiceType: 'top_rated',
      routerLink: '/categories',
    },
    {
      nameType: 'Prochaines sorties',
      valueChoiceType: 'upcoming',
      routerLink: '/categories',
    },
  ];

  tvTypes: Type[] = [
    {
      nameType: "Diffusées aujourd'hui",
      valueChoiceType: 'airing_today',
      routerLink: '/categories',
    },
    {
      nameType: 'Séries populaires',
      valueChoiceType: 'popular',
      routerLink: '/categories',
    },
    {
      nameType: 'Séries les mieux notées',
      valueChoiceType: 'top_rated',
      routerLink: '/categories',
    },
    {
      nameType: 'En cours de diffusion',
      valueChoiceType: 'on_the_air',
      routerLink: '/categories',
    },
  ];

  loadTypes(): void {
    if (this.choiceActivityInternal() === 'movie') {
      this.types.set(this.movieTypes);
    } else if (this.choiceActivityInternal() === 'tv') {
      this.types.set(this.tvTypes);
    }
  }

  methodFor(valuechoiceType: string): () => void {
    return () => this.valueChoiceType(valuechoiceType);
  }

  valueChoiceType(valuechoiceType: string) {
    this.choiceType.set(valuechoiceType);
  }
}
