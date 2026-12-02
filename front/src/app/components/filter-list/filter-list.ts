import { Component, inject, computed, signal } from '@angular/core';
import { TvShowService } from '../../services/tv-show.service';
import { TvShow } from '../../models/tvShow.model';
import { JsonPipe } from '@angular/common';
import { Activity } from '../../models/filter.model';
import { GenreService } from '../../services/genre.service';
import { Genre } from '../../models/genre.model';

@Component({
  imports: [JsonPipe],
  selector: 'app-filter-list',
  styleUrl: './filter-list.css',
  templateUrl: './filter-list.html',
})
export class FilterList {
  choiceActivity = signal<Activity>('tv');
  mediaGenre = inject(GenreService);
  genreService = this.mediaGenre.genres();
  genre = signal<Genre[]>([]);

  //a mettre dans le service
  constructor() {
    this.mediaGenre.getGenres(this.choiceActivity());
  }

  selectChoice(choice: Activity) {
    this.choiceActivity.set(choice);
  }

  visibleGenre = computed(() => {
    const genre = this.mediaGenre.genres();
    return genre;
  });
}
