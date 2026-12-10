import { Component, computed, inject } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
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

  numberPages = this.service.numberPages;
  page = this.service.page
  private serviceCountries = inject(CountryService);

  // Codes des pays proposés à l'utilisateur
  private readonly shownCountryCodes = ['US', 'FR', 'GB', 'JP', 'ES', 'IN', 'IT', 'DE', 'TR', 'CA', 'MX', 'BR'];

  // Liste des pays TMDB réduite aux pays proposés.
  // Se recalcule quand TMDB a répondu.
  protected countries = computed(() =>
    this.serviceCountries.countries().filter(country => this.shownCountryCodes.includes(country.iso_3166_1))
  );
  protected nameRouterlink = "/suggestion-film-ou-serie"



  constructor() {
    this.serviceCountries.getCountries();
    this.page.set(3);
    this.step.set(`${this.page() + 1} sur ${this.numberPages().length}`);
    this.page.set(4);
  }

  methodFor(nameChoiceCountry: string): () => void {
    return () => this.methodchoiceCountry(nameChoiceCountry);
  }
  methodchoiceCountry(nameChoiceCountry: string) {
    this.choiceCountry.set(nameChoiceCountry)
  }




}
