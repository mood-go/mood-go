import { Component, input, viewChild, inject, computed } from '@angular/core';
import { MediaDetails } from '../../models/movies-tv-book/media.model';
import { RouterLink } from '@angular/router';
import { CurrencyPipe } from '@angular/common';
import { ContentSuggestion } from '../content-suggestion/content-suggestion';
import { ServiceStep } from '../../services/service-step.service';

@Component({
  imports: [RouterLink, CurrencyPipe],
  selector: 'app-event-details',
  styleUrl: './event-details.css',
  templateUrl: './event-details.html',
})
export class EventDetails {
  mediaDetails = input.required<MediaDetails>();
  private serviceStep = inject(ServiceStep);

  protected fromSuggestion = computed(() => {
    const suggestion = this.serviceStep.suggestion();

    // Pas de suggestion (arrivée depuis une liste ou page rafraîchie)
    if (suggestion === null) {
      return false;
    }

    // L'id TMDB est un nombre, celui de la fiche une chaîne : on les compare en texte
    return String(suggestion.id) === this.mediaDetails().id;
  });
}
