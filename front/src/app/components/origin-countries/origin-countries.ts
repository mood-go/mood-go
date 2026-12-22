import { Component, computed, inject } from '@angular/core';
import { ServiceStep } from '../../services/service-step.service';
import { Country } from '../../models/movies-tv-book/movieAndTvShow.model';
import { SelectLink } from '../select-link/select-link';
import { LinkNavigationActivityInternal } from '../link-navigation-activity-internal/link-navigation-activity-internal';
import { CountryService } from '../../services/intern-activity-list/countries.service';
import { ChoiceCardStyle } from '../../models/choice-card.model';

// Seulement l'icône et la couleur : pas de description pour les pays
type CountryStyle = Pick<ChoiceCardStyle, 'icon' | 'color'>;

import { StepProgress } from '../step-progress/step-progress';
@Component({
  imports: [StepProgress, SelectLink, LinkNavigationActivityInternal],
  selector: 'app-origin-countries',
  styleUrl: './origin-countries.css',
  templateUrl: './origin-countries.html',
})
export class OriginCountries {
  private service = inject(ServiceStep);
  private choiceCountry = this.service.choiceCountry;

  private serviceCountries = inject(CountryService);

  private readonly shownCountryCodes = [
    'US',
    'FR',
    'GB',
    'JP',
    'ES',
    'IN',
    'IT',
    'DE',
    'TR',
    'CA',
    'MX',
    'BR',
  ];

  protected countries = computed(() =>
    this.serviceCountries
      .countries()
      .filter((country) => this.shownCountryCodes.includes(country.iso_3166_1)),
  );

  // Monument et couleur de la carte pour chaque code pays ISO
  private readonly countryStyles: Record<string, CountryStyle> = {
    US: { icon: 'liberty', color: 'blue' },
    FR: { icon: 'eiffel', color: 'purple' },
    GB: { icon: 'big-ben', color: 'cyan' },
    JP: { icon: 'torii', color: 'pink' },
    ES: { icon: 'sagrada-familia', color: 'orange' },
    IN: { icon: 'taj-mahal', color: 'gold' },
    IT: { icon: 'colosseum', color: 'green' },
    DE: { icon: 'brandenburg', color: 'yellow' },
    TR: { icon: 'hagia-sophia', color: 'red' },
    CA: { icon: 'cn-tower', color: 'red' },
    MX: { icon: 'chichen-itza', color: 'green' },
    BR: { icon: 'christ-redeemer', color: 'gold' },
  };

  protected styleFor(code: string): CountryStyle | undefined {
    return this.countryStyles[code];
  }

  constructor() {
    this.serviceCountries.getCountries();
  }

  methodFor(nameChoiceCountry: string): () => void {
    return () => this.methodchoiceCountry(nameChoiceCountry);
  }
  methodchoiceCountry(nameChoiceCountry: string) {
    this.choiceCountry.set(nameChoiceCountry);
  }
}
