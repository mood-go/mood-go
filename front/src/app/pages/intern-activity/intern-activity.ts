import { Component } from '@angular/core';
import { MovieTvShowList } from '../../components/movie-tv-show-list/movie-tv-show-list';

@Component({
  imports: [MovieTvShowList],
  selector: 'app-intern-activity',
  styleUrl: './intern-activity.css',
  templateUrl: './intern-activity.html',
})
export class InternActivity {}
