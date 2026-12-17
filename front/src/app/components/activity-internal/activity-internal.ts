import { Component, inject, signal } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
import { SelectLink } from '../select-link/select-link';
import { ActivityInt } from '../../models/movieAndTvShow.model';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';
import { StepProgress } from '../step-progress/step-progress';
import { activityInternal } from '../../models/model-serviceStep';
import { ChoiceCardStyle } from '../../models/choice-card.model';
import { string } from 'zod';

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
  // Chaque choix a aussi son apparence de carte : icône, petit texte et couleur
  activityInternal: (ActivityInt & ChoiceCardStyle)[] = [
    {
      nameActivityInternal: 'Livre',
      nameChoiceActivityInternal: 'book',
      routerLink: '/types',
      icon: 'book',
      description: 'Une histoire à dévorer',
      color: 'gold',
    },
    {
      nameActivityInternal: 'Film',
      nameChoiceActivityInternal: 'movie',
      routerLink: '/types',
      icon: 'film',
      description: 'Une soirée, une histoire',
      color: 'orange',
    },
    {
      nameActivityInternal: 'Série',
      nameChoiceActivityInternal: 'tv',
      routerLink: '/types',
      icon: 'tv',
      description: 'Épisode après épisode',
      color: 'blue',
    },
  ];

  methodChoiceActivityInternal(namechoice: activityInternal): void {
    this.choiceActivityInternal.set(namechoice);
  }

  methodFor(namechoice: activityInternal): () => void {
    return () => this.methodChoiceActivityInternal(namechoice);
  }
}
