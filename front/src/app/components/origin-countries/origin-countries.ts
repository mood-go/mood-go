import { Component, inject } from '@angular/core';
import { ServiceStep } from '../../services/service-step';
import { Country } from '../../models/movieAndTvShow.model';
import { SelectLink } from '../select-link/select-link';
import { LinkNavigationActivityInternal} from '../link-navigation-activity-internal/link-navigation-activity-internal';

@Component({
  imports: [SelectLink, LinkNavigationActivityInternal],
  selector: 'app-origin-countries',
  styleUrl: './origin-countries.css',
  templateUrl: './origin-countries.html',
})
export class OriginCountries {

service = inject(ServiceStep);

choiceCountry = this.service.choiceCountry;
step = this.service.step;

constructor() {
  // Indique l'étape au composant de navigation (lien Retour vers les catégories)
  this.step.set('4 sur 4');
}


  countries: Country[] = [
  { nameCountry: 'États-Unis', method: this.choiceUs.bind(this),  routerLink : "/suggestedMovieOrTVShow" },
  { nameCountry: 'Corée du Sud',  method: this.choiceKr.bind(this), routerLink : "/suggestedMovieOrTVShow"  },
  { nameCountry: 'Royaume-Uni',  method: this.choiceGb.bind(this), routerLink : "/suggestedMovieOrTVShow"  },
  { nameCountry: 'Japon',   method: this.choiceJp.bind(this), routerLink : "/suggestedMovieOrTVShow"  },
  { nameCountry: 'France',   method: this.choiceFr.bind(this), routerLink : "/suggestedMovieOrTVShow"  },
  { nameCountry: 'Espagne',   method: this.choiceEs.bind(this), routerLink : "/suggestedMovieOrTVShow"   },
  { nameCountry: 'Turquie',   method: this.choiceTr.bind(this), routerLink : "/suggestedMovieOrTVShow"  },
  { nameCountry: 'Allemagne',   method: this.choiceDe.bind(this), routerLink : "/suggestedMovieOrTVShow"   },
  { nameCountry: 'Canada',   method: this.choiceCa.bind(this) , routerLink : "/suggestedMovieOrTVShow"  },
  { nameCountry: 'Inde',   method: this.choiceIn.bind(this) , routerLink : "/suggestedMovieOrTVShow"  },
];


choiceUs(): void {
  this.choiceCountry.set('US')
};

choiceKr(): void {
  this.choiceCountry.set('KR')
};

choiceGb(): void {
  this.choiceCountry.set('GB')
};

choiceFr(): void {
  this.choiceCountry.set('FR')
};

choiceJp(): void {
  this.choiceCountry.set('JP')
};

choiceEs(): void {
  this.choiceCountry.set('ES')
};

choiceTr(): void {
  this.choiceCountry.set('TR')
};

choiceDe(): void {
  this.choiceCountry.set('DE')
};

choiceCa(): void {
  this.choiceCountry.set('CA')
};

choiceIn(): void {
  this.choiceCountry.set('IN')
};





}
