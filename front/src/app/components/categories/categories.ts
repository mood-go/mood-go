import { Component, inject, input, signal, computed } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
import { SelectButton } from '../select-button/select-button';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';
import { GenreService } from '../../services/genre.service';

import { StepProgress } from '../step-progress/step-progress';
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

  constructor() {
    this.loadCategories();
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
