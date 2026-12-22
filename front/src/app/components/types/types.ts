import { Component, inject, signal, input, effect } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
import { SelectLink } from '../select-link/select-link';
import { TypeShema } from '../../models/movies-tv-book/movieAndTvShow.model';
import { Categories } from '../categories/categories';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';

import { StepProgress } from '../step-progress/step-progress';
import { ChoiceCardStyle } from '../../models/choice-card.model';

// Un type avec son apparence de carte : icône, petit texte et couleur
type TypeCard = TypeShema & ChoiceCardStyle;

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
  protected types = signal<TypeCard[]>([]);

  constructor() {
    this.loadTypes();
  }

  movieTypes: TypeCard[] = [
    {
      nameType: 'Films actuellement',
      nameChoiceType: 'now_playing',
      icon: 'calendar',
      color: 'green',
    },
    {
      nameType: 'Film populaires',
      nameChoiceType: 'popular',
      icon: 'flame',
      color: 'pink',
    },
    {
      nameType: 'Films les mieux notés',
      nameChoiceType: 'top_rated',
      icon: 'star',
      color: 'yellow',
    },
    {
      nameType: 'Prochaines sorties',
      nameChoiceType: 'upcoming',
      icon: 'clock',
      color: 'purple',
    },
  ];

  tvTypes: TypeCard[] = [
    {
      nameType: "Diffusées aujourd'hui",
      nameChoiceType: 'airing_today',
      icon: 'calendar',
      color: 'green',
    },
    {
      nameType: 'Séries populaires',
      nameChoiceType: 'popular',
      icon: 'flame',
      color: 'pink',
    },
    {
      nameType: 'Séries les mieux notées',
      nameChoiceType: 'top_rated',
      icon: 'star',
      color: 'yellow',
    },
    {
      nameType: 'En cours de diffusion',
      nameChoiceType: 'on_the_air',
      icon: 'play',
      color: 'cyan',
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
