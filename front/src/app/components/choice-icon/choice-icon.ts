import { Component, input } from '@angular/core';
import { ChoiceColor } from '../../models/choice-card.model';

// Tuile de couleur avec une icône, affichée en haut des cartes de choix
@Component({
  selector: 'app-choice-icon',
  styleUrl: './choice-icon.css',
  templateUrl: './choice-icon.html',
})
export class ChoiceIcon {
  // Nom du fichier SVG dans /assets/images/icon/guided-search/ (sans .svg)
  icon = input.required<string>();
  color = input<ChoiceColor>('blue');
  // Carte sélectionnée : la tuile devient pleine
  selected = input<boolean>(false);

  protected iconUrl(): string {
    return `url(/assets/images/icon/guided-search/${this.icon()}.svg)`;
  }
}
