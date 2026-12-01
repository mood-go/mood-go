import { Component } from '@angular/core';
import { Breadcrumb } from '../breadcrumb/breadcrumb';

@Component({
  imports: [Breadcrumb],
  selector: 'app-event-details',
  styleUrl: './event-details.css',
  templateUrl: './event-details.html',
})
export class EventDetails {}
