import { Component, inject } from '@angular/core';
import { ServiceStep } from '../../services/service-step';
import { SelectButton } from '../select-button/select-button';

@Component({
  imports: [SelectButton],
  selector: 'app-movie-types',
  styleUrl: './movie-types.css',
  templateUrl: './movie-types.html',
})
export class MovieTypes {

  serviceStep = inject(ServiceStep);

  choiceType = this.serviceStep.choiceType;

  movieTypes = [{ nameType: "Films actuellement", methodeType: this.nowPlaying.bind(this) },
  {
    nameType: "Film populaires", methodeType: this.popular.bind(this)
  },
  {
    nameType: "Films les mieux notés", methodeType: this.topRated.bind(this)
  },
  {
    nameType: "Prochaines sorties", methodeType: this.upComing.bind(this)
  }
  ]

  nowPlaying() {
    this.choiceType.set("now_playing");

  };

  popular() {
    this.choiceType.set("popular");

  };

  topRated() {
    this.choiceType.set("top_rated");

  }

  upComing() {
    this.choiceType.set("upcoming");
  }


}
