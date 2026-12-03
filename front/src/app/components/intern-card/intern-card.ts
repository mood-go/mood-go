import { Component, input, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TvShow } from '../../models/tvShow.model';
import { environment } from '../../../environments/environment';
import { NgOptimizedImage } from '@angular/common';
import { GenreService } from '../../services/genre.service';
@Component({
  imports: [RouterLink, NgOptimizedImage],
  selector: 'app-intern-card',
  styleUrl: './intern-card.css',
  templateUrl: './intern-card.html',
})
export class InternCard {
  media = input.required<TvShow>();
  base_url = environment.tmdbBaseImageUrl;
  genreService = inject(GenreService);

  genreName = computed(() => {
    return this.genreService
      .genres()
      .filter((el) => this.media().genre_ids.includes(el.id))
      .map((el) => el.name);
  });
}
