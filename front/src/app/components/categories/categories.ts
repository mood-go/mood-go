import { Component, inject, input, signal, computed } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
import { SelectButton } from '../select-button/select-button';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';
import { GenreService } from '../../services/genre.service';

import { StepProgress } from '../step-progress/step-progress';
import { ChoiceCardStyle } from '../../models/choice-card.model';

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
  private readonly categoryStyles: Record<number, ChoiceCardStyle> = {
    28: { icon: 'bolt', description: 'Adrénaline & cascades', color: 'orange' },
    12: { icon: 'compass', description: 'Quêtes & grands espaces', color: 'green' },
    16: { icon: 'sparkles', description: 'Pour petits et grands', color: 'cyan' },
    99: { icon: 'globe', description: "Apprendre en s'évadant", color: 'blue' },
    10751: { icon: 'house', description: 'À regarder ensemble', color: 'yellow' },
    36: { icon: 'hourglass', description: "Récits d'époque", color: 'gold' },
    10749: { icon: 'heart', description: 'Cœurs qui battent', color: 'pink' },
    10770: { icon: 'tv', description: 'Format télé', color: 'purple' },
    10752: { icon: 'shield', description: 'Batailles & courage', color: 'red' },
    18: { icon: 'cloud-rain', description: 'Émotions fortes', color: 'red' },
    35: { icon: 'smile', description: 'Rire garanti', color: 'yellow' },
    80: { icon: 'search', description: 'Enquêtes & suspense', color: 'purple' },
    10759: { icon: 'bolt', description: 'Adrénaline & grands espaces', color: 'orange' },
    10765: { icon: 'rocket', description: 'Autres mondes', color: 'cyan' },
    9648: { icon: 'question', description: 'Secrets & énigmes', color: 'purple' },
    10764: { icon: 'camera', description: 'Dans la vraie vie', color: 'pink' },
  };

  constructor() {
    this.loadCategories();
  }

  // Apparence d'un genre ; undefined si le genre n'est pas dans la liste (carte simple)
  protected styleFor(id: number): ChoiceCardStyle | undefined {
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
