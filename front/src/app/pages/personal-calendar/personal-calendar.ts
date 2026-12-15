import { Component } from '@angular/core';
import { Calendar } from '../../components/calendar/calendar';

@Component({
  imports: [Calendar],
  selector: 'app-personal-calendar',
  styleUrl: './personal-calendar.css',
  templateUrl: './personal-calendar.html',
})
export class PersonalCalendar {}
