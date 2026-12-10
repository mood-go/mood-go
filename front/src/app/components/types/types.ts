import { Component, inject, signal, input, effect } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
import { SelectLink } from '../select-link/select-link';
import { Type } from '../../models/movieAndTvShow.model';
import { Categories } from '../categories/categories';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';

@Component({
  imports: [SelectLink, LinkNavigationActivityInternal],
  selector: 'app-types',
  styleUrl: './types.css',
  templateUrl: './types.html',
})
export class Types {

  private serviceStep = inject(ServiceStep);
  step = this.serviceStep.step;
  page = this.serviceStep.page;
  numberPages = this.serviceStep.numberPages
  private choiceActivityInternal = this.serviceStep.choiceActivityInternal;
  private choiceType = this.serviceStep.choiceType;
  protected types = signal<Type[]>([]);

  constructor() {
    this.page.set(1);
    this.step.set(`${this.page() + 1} sur ${this.numberPages().length}`);
    this.page.set(2);
    this.loadTypes();

  }


  movieTypes: Type[] = [{ nameType: "Films actuellement", valueChoiceType: "now_playing", routerLink: "/categories" },
  {
    nameType: "Film populaires", valueChoiceType: "popular", routerLink: "/categories"
  },
  {
    nameType: "Films les mieux notés", valueChoiceType: "top_rated", routerLink: "/categories"
  },
  {
    nameType: "Prochaines sorties", valueChoiceType: "upcoming", routerLink: "/categories"
  }
  ]



  loadTypes(): void {
    if (this.choiceActivityInternal() === 'movie') {
      this.types.set(this.movieTypes)
    }
   // else if (this.choiceActivityInternal() === 'tv') {
     // this.types.set(this.tvTypes)
   // }
  }


  methodFor(valuechoiceType: string): () => void {
    return () => this.valueChoiceType(valuechoiceType);
  }

  valueChoiceType(valuechoiceType: string) {
    this.choiceType.set(valuechoiceType);
  };

}
