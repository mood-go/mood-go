import { Component, inject, input, signal , computed } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
import { SelectButton } from '../select-button/select-button';

import { Category } from '../../models/movieAndTvShow.model';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';
import { GenreService } from '../../services/genre.service';

@Component({
  imports: [SelectButton, LinkNavigationActivityInternal],
  selector: 'app-categories',
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {

  private serviceStep = inject(ServiceStep);
  step = this.serviceStep.step;
  numberPages = this.serviceStep.numberPages;
  page = this.serviceStep.page
  messageNumberCategory = signal<string>('3 choix possibles')
  private choiceActivityInternal = this.serviceStep.choiceActivityInternal;
  private choiceCategory = this.serviceStep.choiceCategory;
  private serviceGenre = inject(GenreService);
  private readonly hiddenGenreIds = [37, 35, 80, 18, 14, 27, 10402, 9648, 878, 53];
// Liste des genres TMDB sans ceux qu'on ne propose pas
protected categories = computed(() =>
  this.serviceGenre.genres().filter(genre => !this.hiddenGenreIds.includes(genre.id))
);
 

  constructor() {
    this.page.set(2);
    this.step.set(`${this.page() + 1} sur ${this.numberPages().length}`);
    this.page.set(3);
    this.loadCategories();
  }

  methodFor(id: number): () => void {
    return () => this.toggleCategory(id);
  }
  toggleCategory(id: number) {
    if (this.choiceCategory().includes(id)) {
      this.choiceCategory.update(categories =>
        categories.filter(categoryId => categoryId !== id));
      // Moins de 3 choix après le retrait : on remet le message de départ
      if (this.choiceCategory().length < 3) {
        this.messageNumberCategory.set('3 choix possibles');
      }
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, id]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  }



  // mon button qui va afficher chaque button de selection de catégorie dois recevoir ma methode(this.toggleCategory(id) qui va remplir ke chois de categorie de l'utilisateur dans le service
  //et du coup j'ai fais une methode (methodFor(id: number) qui me permet d'envoyer cette methode sans l'executer .


  loadCategories(): void {

    if (this.choiceActivityInternal() === "movie") {
      this.serviceGenre.getAllGenres("movie")
    }
    else if (this.choiceActivityInternal() === "tv") {
      this.serviceGenre.getAllGenres("tv")
    }
  }

}