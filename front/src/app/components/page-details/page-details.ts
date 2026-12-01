import { Component } from '@angular/core';
import { EventDetails } from '../event-details/event-details';
import { Breadcrumb } from '../breadcrumb/breadcrumb';

@Component({
  imports: [EventDetails, Breadcrumb],
  selector: 'app-page-details',
  styleUrl: './page-details.css',
  templateUrl: './page-details.html',
})
export class PageDetails {}
