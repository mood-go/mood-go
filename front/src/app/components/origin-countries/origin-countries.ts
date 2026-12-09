import { Component, inject } from '@angular/core';
import { ServiceStep } from '../../services/service-step';
import { Country } from '../../models/movieAndTvShow.model';
import { SelectLink } from '../select-link/select-link';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';
import { CountryService } from '../../services/countries.service';

@Component({
  imports: [SelectLink, LinkNavigationActivityInternal],
  selector: 'app-origin-countries',
  styleUrl: './origin-countries.css',
  templateUrl: './origin-countries.html',
})
export class OriginCountries {

  private service = inject(ServiceStep);
  private choiceCountry = this.service.choiceCountry;
  protected step = this.service.step;
  private serviceCountries = inject(CountryService);
  protected countries = this.serviceCountries.countries;
  protected nameRouterlink = "/suggestedMovieOrTVShow"



  constructor() {
    this.serviceCountries.getCountries();
    this.step.set('4 sur 4');
  }

  methodFor(nameChoiceCountry: string): () => void {
    return () => this.methodchoiceCountry(nameChoiceCountry);
  }
  methodchoiceCountry(nameChoiceCountry: string) {
    this.choiceCountry.set(nameChoiceCountry)
  }




}
