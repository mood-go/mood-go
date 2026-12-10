import { Component, input, viewChild } from '@angular/core';
import { MediaDetails } from '../../models/media.model';
import { RouterLink } from '@angular/router';
import { ContentSuggestion } from '../content-suggestion/content-suggestion';

@Component({
  imports: [RouterLink],
  selector: 'app-event-details',
  styleUrl: './event-details.css',
  templateUrl: './event-details.html',
})
export class EventDetails {
  mediaDetails = input.required<MediaDetails>();
     readonly otherSuggestionActivityInternal = viewChild.required(ContentSuggestion);

  otherSuggestion(): void {
    this.otherSuggestionActivityInternal().otherSuggestionActivityInternal();
  }
}
