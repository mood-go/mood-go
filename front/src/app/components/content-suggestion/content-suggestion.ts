import { Component, inject, signal } from '@angular/core';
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
  choiceCategory= this.serviceStep.choiceCategories  ;
  suggestion = this.serviceStep.suggestion ;
  loading = this.serviceStep.loading;
  messageError = this.serviceStep.messageError;
  routerLinkOtherSuggestion = '/suggestedMovieOrTVShow'




 constructor(){
     
  this.serviceStep.suggestionActivityInternal()
    
  }


}
