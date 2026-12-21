import { Component, inject, input, signal, computed } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
import { SelectButton } from '../select-button/select-button';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';
import { GenreService } from '../../services/intern-activity-list/genre.service';

import { StepProgress } from '../step-progress/step-progress';
import { ChoiceCardStyle } from '../../models/choice-card.model';

// Seulement l'icône et la couleur : pas de description pour les catégories
type CategoryStyle = Pick<ChoiceCardStyle, 'icon' | 'color'>;

@Component({
  imports: [StepProgress, SelectButton, LinkNavigationActivityInternal],
  selector: 'app-categories',
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {
  private serviceStep = inject(ServiceStep);
  messageNumberCategory = signal<string>('3 choix possibles');
  private choiceActivityInternal = this.serviceStep.choiceActivityInternal;
  private choiceCategory = this.serviceStep.choiceCategory;
  private serviceGenre = inject(GenreService);
  private readonly hiddenGenreIds = [37, 35, 80, 18, 14, 27, 10402, 9648, 878, 53];
  private readonly hiddenTvGenreIds = [37, 10751, 10762, 10763, 10766, 10767, 10768];
  // Liste des genres cachés selon l'activité choisie (films ou séries)
  private hiddenIds = computed(() =>
    this.choiceActivityInternal() === 'movie' ? this.hiddenGenreIds : this.hiddenTvGenreIds,
  );
  protected categories = computed(() =>
    this.serviceGenre.genres().filter((genre) => !this.hiddenIds().includes(genre.id)),
  );

  // Apparence de la carte de chaque genre TMDB affiché (clé = id du genre)
  private readonly categoryStyles: Record<number, CategoryStyle> = {
    28: { icon: 'bolt', color: 'orange' },
    12: { icon: 'compass', color: 'green' },
    16: { icon: 'sparkles', color: 'cyan' },
    99: { icon: 'globe', color: 'blue' },
    10751: { icon: 'house', color: 'yellow' },
    36: { icon: 'hourglass', color: 'gold' },
    10749: { icon: 'heart', color: 'pink' },
    10770: { icon: 'tv', color: 'purple' },
    10752: { icon: 'shield', color: 'red' },
    18: { icon: 'cloud-rain', color: 'red' },
    35: { icon: 'smile', color: 'yellow' },
    80: { icon: 'search', color: 'purple' },
    10759: { icon: 'bolt', color: 'orange' },
    10765: { icon: 'rocket', color: 'cyan' },
    9648: { icon: 'question', color: 'purple' },
    10764: { icon: 'camera', color: 'pink' },
  };

  constructor() {
    this.loadCategories();
  }

  // Apparence d'un genre ; undefined si le genre n'est pas dans la liste (carte simple)
  protected styleFor(id: number): CategoryStyle | undefined {
    return this.categoryStyles[id];
  }

  methodFor(id: number): () => void {
    return () => this.toggleCategory(id);
  }
  toggleCategory(id: number) {
    if (this.choiceCategory().includes(id)) {
      this.choiceCategory.update((categories) =>
        categories.filter((categoryId) => categoryId !== id),
      );
    } else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update((categories) => [...categories, id]);
      this.messageNumberCategory.set('3 choix possibles');
    } else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  }

  // mon button qui va afficher chaque button de selection de catégorie dois recevoir ma methode(this.toggleCategory(id) qui va remplir ke chois de categorie de l'utilisateur dans le service
  //et du coup j'ai fais une methode (methodFor(id: number) qui me permet d'envoyer cette methode sans l'executer .

  loadCategories(): void {
    if (this.choiceActivityInternal() === 'movie') {
      this.serviceGenre.getAllGenres('movie');
    } else if (this.choiceActivityInternal() === 'tv') {
      this.serviceGenre.getAllGenres('tv');
    }
  }
}
