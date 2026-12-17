// Couleurs possibles pour la tuile d'une carte de choix (définies dans choice-icon.css)
export type ChoiceColor =
  | 'orange'
  | 'green'
  | 'pink'
  | 'purple'
  | 'gold'
  | 'blue'
  | 'yellow'
  | 'red'
  | 'cyan';

// Apparence d'une carte de choix : icône (nom du fichier SVG), petit texte et couleur
export type ChoiceCardStyle = {
  icon: string;
  description: string;
  color: ChoiceColor;
};
