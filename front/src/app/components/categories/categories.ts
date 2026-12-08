import { Component, inject, input, signal } from '@angular/core';
import { ServiceStep } from '../../services/service-step';
import { SelectButton } from '../select-button/select-button';

import { Category } from '../../models/movieAndTvShow.model';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';

@Component({
  imports: [SelectButton, LinkNavigationActivityInternal],
  selector: 'app-categories',
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {


  serviceStep = inject(ServiceStep);
  step = this.serviceStep.step;
  messageNumberCategory = signal<string>('3 choix possibles')
  choiceActivityInternal = this.serviceStep.choiceActivityInternal;
  choiceCategory = this.serviceStep.choiceCategory;
  categories = signal<Category[]>([]);


  constructor() {
    this.step.set('3 sur 4')
    this.loadCategories();
  }

  movieCategories: Category[] = [{ nameCategory: "Action", idCategory: 28, methodCategory: this.choiceAction.bind(this) },
  {
    nameCategory: "Animation", idCategory: 16, methodCategory: this.choiceAnimation.bind(this)
  },
  {
    nameCategory: "Comédie", idCategory: 35, methodCategory: this.choiceComedy.bind(this)
  },
  {
    nameCategory: "Documentaire film", idCategory: 99, methodCategory: this.choiceDocumentary.bind(this)

  }, {
    nameCategory: "Drame", idCategory: 18, methodCategory: this.choiceDrama.bind(this)

  }, {
    nameCategory: "famille", idCategory: 10751, methodCategory: this.choiceFamily.bind(this)

  }, {
    nameCategory: "Fantastique", idCategory: 14, methodCategory: this.choiceFantasy.bind(this)

  }, {
    nameCategory: "Histoire", idCategory: 36, methodCategory: this.choiceHistory.bind(this)

  }, {
    nameCategory: "Horreur", idCategory: 27, methodCategory: this.choiceHorror.bind(this)

  },
  {
    nameCategory: "Science fiction", idCategory: 878, methodCategory: this.choiceScienceFiction.bind(this)

  },
  {
    nameCategory: "Musique", idCategory: 10402, methodCategory: this.choiceMusic.bind(this)

  },
  {
    nameCategory: "Mystère", idCategory: 9648, methodCategory: this.choiceMystery.bind(this)

  },
  {
    nameCategory: "Thriller", idCategory: 53, methodCategory: this.choiceThriller.bind(this)

  },
  {
    nameCategory: "Guerre", idCategory: 10752, methodCategory: this.choiceWar.bind(this)

  },
  {
    nameCategory: "Western", idCategory: 37, methodCategory: this.choiceWestern.bind(this)

  }
  ]

  tvCategories: Category[] = [];


  loadCategories(): void {

    if (this.choiceActivityInternal() === "movie") {
      this.categories.set(this.movieCategories)
    }
    else if (this.choiceActivityInternal() === "tv") {
      this.categories.set(this.tvCategories);
    }
  }

  choiceAction() {
    if (this.choiceCategory().includes(28)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 28));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 28]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  }

  choiceAnimation() {
    if (this.choiceCategory().includes(16)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 16));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 16]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };


  choiceComedy() {
    if (this.choiceCategory().includes(35)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 35));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 35]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };



  choiceDocumentary() {
    if (this.choiceCategory().includes(99)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 99));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 99]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };




  choiceDrama() {
    if (this.choiceCategory().includes(18)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 18));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 18]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };




  choiceFamily() {
    if (this.choiceCategory().includes(10751)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 10751));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 10751]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };



  choiceFantasy() {
    if (this.choiceCategory().includes(14)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 14));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 14]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };


  choiceHistory() {
    if (this.choiceCategory().includes(36)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 36));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 36]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };


  choiceHorror() {
    if (this.choiceCategory().includes(27)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 27));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 27]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };


  choiceMystery() {
    if (this.choiceCategory().includes(9648)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 9648));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 9648]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };



  choiceMusic() {
    if (this.choiceCategory().includes(10402)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 10402));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 10402]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };



  choiceScienceFiction() {
    if (this.choiceCategory().includes(878)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 878));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 878]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };



  choiceThriller() {
    if (this.choiceCategory().includes(53)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 53));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 53]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };



  choiceWar() {
    if (this.choiceCategory().includes(10752)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 10752));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 10752]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };


  choiceWestern() {
    if (this.choiceCategory().includes(37)) {
      this.choiceCategory.update(categories =>
        categories.filter(id => id !== 37));
    }

    else if (this.choiceCategory().length < 3) {
      this.choiceCategory.update(categories => [...categories, 37]);
    }
    else {
      this.messageNumberCategory.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
    }
  };

}



