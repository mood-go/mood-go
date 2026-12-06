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

  choiceActivityInternal = this.serviceStep.choiceActivityInternal;

  choiceCategories= this.serviceStep.choiceCategories;
  alert = signal<string>('');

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
    if (this.choiceCategories().includes(28)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 28));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 28]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  }

  choiceAnimation(){
    if (this.choiceCategories().includes(16)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 16));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 16]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };


  choiceComedy(){
    if (this.choiceCategories().includes(35)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 35));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 35]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };



    choiceDocumentary(){
    if (this.choiceCategories().includes(99)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 99));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 99]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };




    choiceDrama(){
    if (this.choiceCategories().includes(18)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 18));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 18]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };




    choiceFamily(){
    if (this.choiceCategories().includes(10751)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 10751));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 10751]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };



    choiceFantasy(){
    if (this.choiceCategories().includes(14)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 14));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 14]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };


   choiceHistory(){
    if (this.choiceCategories().includes(36)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 36));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 36]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };


   choiceHorror(){
    if (this.choiceCategories().includes(27)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 27));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 27]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };


  choiceMystery(){
    if (this.choiceCategories().includes(9648)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 9648));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 9648]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };



  choiceMusic(){
    if (this.choiceCategories().includes(10402)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 10402));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 10402]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };



    choiceScienceFiction(){
    if (this.choiceCategories().includes(878)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 878));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 878]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };



    choiceThriller(){
    if (this.choiceCategories().includes(53)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 53));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 53]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };



   choiceWar(){
    if (this.choiceCategories().includes(10752)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 10752));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 10752]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };


    choiceWestern(){
    if (this.choiceCategories().includes(37)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 37));
    }

    else if (this.choiceCategories().length < 3) {
    this.choiceCategories.update(categories => [...categories, 37]);
  }
  else {
    this.alert.set('Vous ne pouvez sélectionner que 3 catégories maximum.');
  }
  };

}



