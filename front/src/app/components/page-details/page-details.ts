import { Component } from '@angular/core';
import { EventDetails } from '../event-details/event-details';

@Component({
  imports: [EventDetails],
  selector: 'app-page-details',
  styleUrl: './page-details.css',
  templateUrl: './page-details.html',
})
export class PageDetails {}
