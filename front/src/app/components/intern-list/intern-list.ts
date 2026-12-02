import { Component, inject, signal, computed } from '@angular/core';
import { TvShow } from '../../models/tvShow.model';
import { TvShowService } from '../../services/tv-show.service';
import { NgOptimizedImage } from '@angular/common';
import { InternCard } from '../intern-card/intern-card';

type Activity = 'tv' | 'movie' | 'book';

@Component({
  imports: [NgOptimizedImage, InternCard],
  selector: 'app-intern-list',
  styleUrl: './intern-list.css',
  templateUrl: './intern-list.html',
})
export class InternList {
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
