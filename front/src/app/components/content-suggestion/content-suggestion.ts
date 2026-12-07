import { Component, computed, inject, signal } from '@angular/core';
import { ServiceStep } from '../../services/service-step';
import { MovieResponse, Movie } from '../../models/movie.model';
import { TvShow, TvShowResponse } from '../../models/tvShow.model';
import { RouterLink } from '@angular/router';
@Component({
  imports: [RouterLink],
  selector: 'app-content-suggestion',
  styleUrl: './content-suggestion.css',
  templateUrl: './content-suggestion.html',
})
export class ContentSuggestion  {

  serviceStep = inject(ServiceStep);
  choiceCategory= this.serviceStep.choiceCategory  ;
  choiceActivityInternale = this.serviceStep.choiceActivityInternal;
  suggestion = this.serviceStep.suggestion ;
  loading = this.serviceStep.loading;
  messageError = this.serviceStep.messageError;
  routerLinkOtherSuggestion = '/suggestedMovieOrTVShow'


choiceActivityInternaletranslate = computed(()=> {
  if (this.choiceActivityInternale() === 'movie'){
   return 'film';
  }
  else if(this.choiceActivityInternale() === 'tv'){
    return 'serie';
  }
  else {
    return 'film';
  }
})

 constructor(){
   
  this.serviceStep.suggestionActivityInternal()
  
  }

  otherSuggestionActivityInternal(){
     this.serviceStep.suggestionActivityInternal();
  }


}
