import { Component, input, inject, computed } from '@angular/core';
import { RouterLink } from '@angular/router';
import { NgOptimizedImage } from '@angular/common';
import { MediaDetails } from '../../models/media.model';
import { filter } from 'rxjs';
@Component({
  imports: [RouterLink, NgOptimizedImage],
  selector: 'app-intern-card',
  styleUrl: './intern-card.css',
  templateUrl: './intern-card.html',
})
export class InternCard {
  media = input.required<MediaDetails>();
}
