import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-select-button',
  styleUrl: './select-button.css',
  templateUrl: './select-button.html',
})
export class SelectButton {

  name= input.required<string>();

  methode = input.required<() => void>();

  // true quand le choix fait partie de la sélection (garde la couleur du survol)
  selected = input<boolean>(false);

}
