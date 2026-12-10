// event-list.ts
import { Component, inject } from '@angular/core';
import { EventCard } from '../../event-card/event-card';
import { EventStoreService } from '../../services/event-store.service';
import { NgTemplateOutlet } from '@angular/common';

@Component({
  imports: [EventCard, NgTemplateOutlet], //NgTemplateOutlet un <ng-template> est un morceau de HTML mis de côté, qui ne s'affiche pas tout seul. NgTemplateOutlet est la directive qui dit : « prends ce morceau et affiche-le à cet endroit ».
  selector: 'app-event-list',
  styleUrl: './event-list.css',
  templateUrl: './event-list.html',
})
export class EventList {
  readonly store = inject(EventStoreService);   // on récupère le store pour pouvoir l'utiliser dans le template

  // value = ce qu'on envoie à l'API, label = ce qu'on affiche
  readonly types = [
    { value: 'Exhibition', label: 'Expositions' },
    { value: 'ShowEvent', label: 'Spectacles' },
    { value: 'Conference', label: 'Conférences' },
    { value: 'Concert', label: 'Concerts' },
    { value: 'Festival', label: 'Festivals' },
  ];

  constructor() {       // on force le store à se réinitialiser à chaque fois qu'on arrive sur la page
    this.store.goTo(0);
  }

  // Clic sur la bulle déjà active : on retire le filtre
  toggleType(value: string) {
    this.store.setType(this.store.type() === value ? '' : value);
  }
}