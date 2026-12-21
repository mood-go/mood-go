import { Component, input, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { MediaDetails } from '../../models/movies-tv-book/media.model';
import { MEDIA_TYPE_SLUG } from '../../utils/media-type.utils';

@Component({
  imports: [RouterLink],
  selector: 'app-intern-card',
  styleUrl: './intern-card.css',
  templateUrl: './intern-card.html',
})
export class InternCard {
  media = input.required<MediaDetails>();
  readonly routeType = computed(() => MEDIA_TYPE_SLUG[this.media().mediaType].slug);
}
