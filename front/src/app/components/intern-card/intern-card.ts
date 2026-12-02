import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TvShow } from '../../models/tvShow.model';
import { environment } from '../../../environments/environment';
import { NgOptimizedImage } from '@angular/common';
@Component({
  imports: [RouterLink, NgOptimizedImage],
  selector: 'app-intern-card',
  styleUrl: './intern-card.css',
  templateUrl: './intern-card.html',
})
export class InternCard {
  tv = input.required<TvShow>();
  base_url = environment.baseUrlTbmd;
}
