import { Component, computed, inject, signal } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
import { MovieResponse, Movie } from '../../models/movie.model';
import { TvShow, TvShowResponse } from '../../models/tvShow.model';
import { RouterLink } from '@angular/router';
import { DecimalPipe } from '@angular/common';
import { getImageUrl } from '../../utils/tmdb-image';
import { Button } from '../button/button';
@Component({
  imports: [RouterLink, DecimalPipe, Button],
  selector: 'app-content-suggestion',
  styleUrl: './content-suggestion.css',
  templateUrl: './content-suggestion.html',
})
export class ContentSuggestion {

  private serviceStep = inject(ServiceStep);
  private choiceCategory = this.serviceStep.choiceCategory;
  private choiceActivityInternale = this.serviceStep.choiceActivityInternal;
  protected suggestion = this.serviceStep.suggestion;
  protected loading = this.serviceStep.loading;
  protected messageError = this.serviceStep.messageError;
  protected routerLinkOtherSuggestion = '/suggestion-film-ou-serie'


  // Affiche verticale : on ne passe que poster_path,
  // sinon le mapper choisit l'image paysage (backdrop_path)
  posterUrl = computed(() => {
    const result = this.suggestion();
    if (result === null) {
      return '';
    }
    return getImageUrl({ poster_path: result.poster_path, backdrop_path: null });
  });

  choiceActivityInternaletranslate = computed(() => {
    if (this.choiceActivityInternale() === 'movie') {
      return 'film';
    }
    else if (this.choiceActivityInternale() === 'tv') {
      return 'serie';
    }
    else {
      return 'film';
    }
  })

  constructor() {

    this.serviceStep.suggestionActivityInternal()

  }

    // Bouton « Autre idée » de la page suggestion : relance une recherche
  otherSuggestionActivityInternal() {
    this.serviceStep.suggestionActivityInternal();
  }




}
