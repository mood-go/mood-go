import { Component , inject , input, signal} from '@angular/core';
import { ServiceStep } from '../../services/service-step';
import { SelectButton } from '../select-button/select-button';
import { RouterLink } from '@angular/router';
import { Category } from '../../models/movieAndTvShow.model';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';

@Component({
  imports: [SelectButton, RouterLink,LinkNavigationActivityInternal ],
  selector: 'app-categories',
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {

 
  serviceStep = inject(ServiceStep);
  step = this.serviceStep.step;
  messageNumberCategory = signal<string>('3 choix possibles')

  choiceActivityInternal = this.serviceStep.choiceActivityInternal;

  choiceCategory= this.serviceStep.choiceCategory;
  

  categories = signal<Category[]>([]);


  constructor(){
    this.step.set('3 sur 3')
    this.loadCategories();
  }

  movieCategories: Category []= [{ nameCategory: "Action", methodeCategory: this.choiceAction.bind(this)},
  {
    nameCategory: "Animation", methodeCategory: this.choiceAnimation.bind(this)
  },
  {
    nameCategory: "Comédie", methodeCategory: this.choiceComedy.bind(this)
  },
  {
    nameCategory: "Documentaire film",methodeCategory: this.choiceDocumentary.bind(this)

  },  {
    nameCategory: "Drame", methodeCategory: this.choiceDrama.bind(this)
    
  },  {
    nameCategory: "famille", methodeCategory: this.choiceFamily.bind(this)
    
  },  {
    nameCategory: "Fantastique", methodeCategory: this.choiceFantasy.bind(this)
    
  },  {
    nameCategory: "Histoire", methodeCategory: this.choiceHistory.bind(this)
    
  },  {
   nameCategory: "Horreur", methodeCategory: this.choiceHorror.bind(this)
    
  }, 
  {
    nameCategory: "Science fiction", methodeCategory: this.choiceScienceFiction.bind(this)
    
  }, 
  {
    nameCategory: "Musique", methodeCategory: this.choiceMusic.bind(this)
    
  }, 
  {
    nameCategory: "Mystère",methodeCategory: this.choiceMystery.bind(this)
    
  }, 
   {
    nameCategory: "Thriller", methodeCategory: this.choiceThriller.bind(this)
    
  },
   {
    nameCategory: "Guerre", methodeCategory: this.choiceWar.bind(this)
    
  },
  {
    nameCategory: "Western", methodeCategory: this.choiceWestern.bind(this)
    
  }
  ]

  tvCategories : Category []= [];


  loadCategories(): void{

    if (this.choiceActivityInternal() === "movie")
    {
       this.categories.set(this.movieCategories)
    }
    else if (this.choiceActivityInternal() === "tv"){
    this.categories.set(this.tvCategories);
    }
  }

  choiceAction(){
    if (this.choiceCategory().includes(28)){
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

  choiceAnimation(){
    if (this.choiceCategory().includes(16)){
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


  choiceComedy(){
    if (this.choiceCategory().includes(35)){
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



    choiceDocumentary(){
    if (this.choiceCategory().includes(99)){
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




    choiceDrama(){
    if (this.choiceCategory().includes(18)){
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




    choiceFamily(){
    if (this.choiceCategory().includes(10751)){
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



    choiceFantasy(){
    if (this.choiceCategory().includes(14)){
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


   choiceHistory(){
    if (this.choiceCategory().includes(36)){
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


   choiceHorror(){
    if (this.choiceCategory().includes(27)){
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


  choiceMystery(){
    if (this.choiceCategory().includes(9648)){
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



  choiceMusic(){
    if (this.choiceCategory().includes(10402)){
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



    choiceScienceFiction(){
    if (this.choiceCategory().includes(878)){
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



    choiceThriller(){
    if (this.choiceCategory().includes(53)){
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



   choiceWar(){
    if (this.choiceCategory().includes(10752)){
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


    choiceWestern(){
    if (this.choiceCategory().includes(37)){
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



