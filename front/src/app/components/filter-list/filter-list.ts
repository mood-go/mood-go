import { Component, inject, computed, signal } from '@angular/core';
import { TvShowService } from '../../services/tv-show.service';
import { TvShow } from '../../models/tvShow.model';
import { JsonPipe } from '@angular/common';
import { Activity } from '../../models/filter.model';

@Component({
  imports: [JsonPipe],
  selector: 'app-filter-list',
  styleUrl: './filter-list.css',
  templateUrl: './filter-list.html',
})
export class FilterList {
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
