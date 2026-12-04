import { Component, inject } from '@angular/core';
import { Location } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-event-not-found',
  styleUrl: './event-not-found.css',
  templateUrl: './event-not-found.html',
})
export class EventNotFound {
  private readonly location = inject(Location);

  // Revient à la page précédente de l'historique du navigateur
  goBack(): void {
    this.location.back();
  }
}
