import { Component , inject } from '@angular/core';
import { ServiceStep } from '../../services/service-step';
import { SelectButton } from '../select-button/select-button';
import { RouterLink } from '@angular/router';
@Component({
  imports: [SelectButton, RouterLink],
  selector: 'app-movie-categories',
  styleUrl: './movie-categories.css',
  templateUrl: './movie-categories.html',
})
export class MovieCategories {


  serviceStep = inject(ServiceStep);

  choiceCategories= this.serviceStep.choiceCategories;

  movieCategories = [{ nameType: "Action", methodeType: this.choiceAction.bind(this)},
  {
    nameType: "Animation", methodeType: this.choiceAnimation.bind(this)
  },
  {
    nameType: "Comédie", methodeType: this.choiceComedy.bind(this)
  },
  {
    nameType: "Documentaire film", methodeType: this.choiceDocumentary.bind(this)

  },  {
    nameType: "Drame", methodeType: this.choiceDrama.bind(this)
    
  },  {
    nameType: "famille", methodeType: this.choiceFamily.bind(this)
    
  },  {
    nameType: "Fantastique", methodeType: this.choiceFantasy.bind(this)
    
  },  {
    nameType: "Histoire", methodeType: this.choiceHistory.bind(this)
    
  },  {
    nameType: "Horreur", methodeType: this.choiceHorror.bind(this)
    
  }, 
  {
    nameType: "Science fiction", methodeType: this.choiceScienceFiction.bind(this)
    
  }, 
  {
    nameType: "Musique", methodeType: this.choiceMusic.bind(this)
    
  }, 
  {
    nameType: "Mystère", methodeType: this.choiceMystery.bind(this)
    
  }, 
   {
    nameType: "Thriller", methodeType: this.choiceThriller.bind(this)
    
  },
   {
    nameType: "Guerre", methodeType: this.choiceWar.bind(this)
    
  },
  {
    nameType: "Western", methodeType: this.choiceWestern.bind(this)
    
  }
  ]


  choiceAction(){
    if (this.choiceCategories().includes(28)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 28));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 28]);
  }
  }

  choiceAnimation(){
    if (this.choiceCategories().includes(16)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 16));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 16]);
  }
  };


  choiceComedy(){
    if (this.choiceCategories().includes(35)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 35));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 35]);
  }
  };



    choiceDocumentary(){
    if (this.choiceCategories().includes(99)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 99));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 99]);
  }
  };




    choiceDrama(){
    if (this.choiceCategories().includes(18)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 18));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 18]);
  }
  };




    choiceFamily(){
    if (this.choiceCategories().includes(10751)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 10751));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 10751]);
  }
  };



    choiceFantasy(){
    if (this.choiceCategories().includes(14)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 14));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 14]);
  }
  };


   choiceHistory(){
    if (this.choiceCategories().includes(36)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 36));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 36]);
  }
  };


   choiceHorror(){
    if (this.choiceCategories().includes(27)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 27));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 27]);
  }
  };


  choiceMystery(){
    if (this.choiceCategories().includes(9648)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 9648));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 9648]);
  }
  };



  choiceMusic(){
    if (this.choiceCategories().includes(10402)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 10402));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 10402]);
  }
  };



    choiceScienceFiction(){
    if (this.choiceCategories().includes(878)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 878));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 878]);
  }
  };



    choiceThriller(){
    if (this.choiceCategories().includes(53)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 53));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 53]);
  }
  };



   choiceWar(){
    if (this.choiceCategories().includes(10752)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 10752));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 10752]);
  }
  };


    choiceWestern(){
    if (this.choiceCategories().includes(37)){
        this.choiceCategories.update(categories =>
      categories.filter(id => id !== 37));
    }

    else if (this.choiceCategories().length < 2) {
    this.choiceCategories.update(categories => [...categories, 37]);
  }
  };

}



