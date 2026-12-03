import { Component, inject, signal } from '@angular/core';
import { ServiceStep } from '../../services/service-step';
import { SelectLink } from '../select-link/select-link';
import { RouterLink } from '@angular/router';

@Component({
  imports: [SelectLink, RouterLink],
  selector: 'app-movie-types',
  styleUrl: './movie-types.css',
  templateUrl: './movie-types.html',
})
export class MovieTypes {

  serviceStep = inject(ServiceStep);

  choiceType = this.serviceStep.choiceType;


  movieTypes = [{ nameType: "Films actuellement", methodeType: this.nowPlaying.bind(this),  routerLink: "/now_playing" },
  {
    nameType: "Film populaires", methodeType: this.popular.bind(this), routerLink: "/popular"
  },
  {
    nameType: "Films les mieux notés", methodeType: this.topRated.bind(this), routerLink: "/top_rated"
  },
  {
    nameType: "Prochaines sorties", methodeType: this.upComing.bind(this), routerLink: "/upcoming"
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
