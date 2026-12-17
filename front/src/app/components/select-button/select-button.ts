import { Component, input } from '@angular/core';
import { ChoiceIcon } from '../choice-icon/choice-icon';
import { ChoiceColor } from '../../models/choice-card.model';

@Component({
  imports: [ChoiceIcon],
  selector: 'app-select-button',
  styleUrl: './select-button.css',
  templateUrl: './select-button.html',
})
export class SelectButton {

  name = input.required<string>();
  method = input.required<() => void>();
  selected = input<boolean>(false);

  // Optionnels : sans icône, la carte garde son affichage simple
  icon = input<string>();
  description = input<string>();
  color = input<ChoiceColor>('blue');

}
