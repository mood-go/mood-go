import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ChoiceIcon } from '../choice-icon/choice-icon';
import { ChoiceColor } from '../../models/choice-card.model';


@Component({
  imports: [RouterLink, ChoiceIcon],
  selector: 'app-select-link',
  styleUrl: './select-link.css',
  templateUrl: './select-link.html',
})
export class SelectLink {
  nameLink = input.required<string>();
  methodLink = input.required<() => void>();
  nameRouterLink = input.required<string>();

  // Optionnels : sans icône, la carte garde son affichage simple (ex. pays d'origine)
  icon = input<string>();
  description = input<string>();
  color = input<ChoiceColor>('blue');
}
