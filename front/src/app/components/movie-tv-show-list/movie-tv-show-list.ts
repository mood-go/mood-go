import { Component, inject, computed, signal } from '@angular/core';
import { TvShowService } from '../../services/tv-show.service';
import { TvShow } from '../../models/tvShow.model';
import { NgOptimizedImage } from '@angular/common';
import { Activity } from '../../models/activity.model';
import { JsonPipe } from '@angular/common';
@Component({
  imports: [NgOptimizedImage, JsonPipe],
  selector: 'app-movie-tv-show-list',
  styleUrl: './movie-tv-show-list.css',
  templateUrl: './movie-tv-show-list.html',
})
export class MovieTvShowList {
  tvShowApi = inject(TvShowService);
  trending = signal<TvShow[]>([]);
  choiceActivity = signal<Activity>('tv');

  constructor() {
    this.tvShowApi.getAllByTrending();
  }

  visibleTvShow = computed(() => {
    const tvShow = this.tvShowApi.trending();
    return tvShow;
  });

  selectChoice(choice: Activity) {
    this.choiceActivity.set(choice);
  }
}
