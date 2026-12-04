import { Component, input, booleanAttribute } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { MediaDetails } from '../../models/media.model';

@Component({
  imports: [RouterLink, NgOptimizedImage],
  selector: 'app-intern-card',
  styleUrl: './intern-card.css',
  templateUrl: './intern-card.html',
})
export class InternCard {
  media = input.required<MediaDetails>();
  priority = input(false, { transform: booleanAttribute });
}
