import { Component, inject, signal, input, effect } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
import { SelectLink } from '../select-link/select-link';
import { TypeShema } from '../../models/movieAndTvShow.model';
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
      valueChoiceType: 'now_playing',
      icon: 'calendar',
      description: 'En ce moment au cinéma',
      color: 'green',
    },
    {
      nameType: 'Film populaires',
      valueChoiceType: 'popular',
      icon: 'flame',
      description: 'Ce que tout le monde regarde',
      color: 'pink',
    },
    {
      nameType: 'Films les mieux notés',
      valueChoiceType: 'top_rated',
      icon: 'star',
      description: 'Les valeurs sûres',
      color: 'yellow',
    },
    {
      nameType: 'Prochaines sorties',
      valueChoiceType: 'upcoming',
      icon: 'clock',
      description: 'À ne pas manquer',
      color: 'purple',
    },
  ];

  tvTypes: TypeCard[] = [
    {
      nameType: "Diffusées aujourd'hui",
      valueChoiceType: 'airing_today',
      icon: 'calendar',
      description: 'Le programme du jour',
      color: 'green',
    },
    {
      nameType: 'Séries populaires',
      valueChoiceType: 'popular',
      icon: 'flame',
      description: 'Ce que tout le monde regarde',
      color: 'pink',
    },
    {
      nameType: 'Séries les mieux notées',
      valueChoiceType: 'top_rated',
      icon: 'star',
      description: 'Les valeurs sûres',
      color: 'yellow',
    },
    {
      nameType: 'En cours de diffusion',
      valueChoiceType: 'on_the_air',
      icon: 'play',
      description: 'Les saisons en cours',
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
