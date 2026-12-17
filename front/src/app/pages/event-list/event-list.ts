// event-list.ts
import { Component, inject } from '@angular/core';
import { EventCard } from '../../event-card/event-card';
import { EventStoreService } from '../../services/event-store.service';
import { NgTemplateOutlet } from '@angular/common';
import { Button } from '../../components/button/button';
import { RouterLink } from '@angular/router';

@Component({
  imports: [EventCard, NgTemplateOutlet,Button,RouterLink],
  selector: 'app-event-list',
  styleUrl: './event-list.css',
  templateUrl: './event-list.html',
})
export class EventList {
  readonly store = inject(EventStoreService);

  // value = ce qu'on envoie à l'API, label = ce qu'on affiche
  readonly types = [
    { value: 'Exhibition', label: 'Expositions' },
    { value: 'ShowEvent', label: 'Spectacles' },
    { value: 'Conference', label: 'Conférences' },
    { value: 'Concert', label: 'Concerts' },
    { value: 'Festival', label: 'Festivals' },
    { value: 'TheaterEvent', label: 'Théâtre' },
    { value: 'FoodEvent', label: 'Gastronomie' },
    { value: 'SportsAndLeisurePlace', label: 'Sports et loisirs' },
  ];

  constructor() {
    this.store.goTo(0);
  }

  // Clic sur la bulle déjà active : on retire le filtre
  toggleType(value: string) {
    this.store.setType(this.store.type() === value ? '' : value);
  }
}