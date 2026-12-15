import { Component } from '@angular/core';
import {
  DateAdapter,
  provideCalendar,
  CalendarPreviousViewDirective,
  CalendarNextViewDirective,
  CalendarMonthViewComponent,
  CalendarWeekViewComponent,
  CalendarDayViewComponent,
  CalendarEvent,
  CalendarView,
  CalendarDatePipe,
  CalendarDateFormatter,
} from 'angular-calendar';
import { adapterFactory } from 'angular-calendar/date-adapters/date-fns';
import { FrenchCalendarDateFormatter } from './calendar-date-formatter';

@Component({
  imports: [
    CalendarPreviousViewDirective,
    CalendarNextViewDirective,
    CalendarMonthViewComponent,
    CalendarWeekViewComponent,
    CalendarDayViewComponent,
    CalendarDatePipe,
  ],
  providers: [
    provideCalendar(
      {
        provide: DateAdapter,
        useFactory: adapterFactory,
      },
    ),
    { provide: CalendarDateFormatter , useClass: FrenchCalendarDateFormatter },
  ],
  styleUrl: './calendar.css',
  selector: 'app-calendar',
  templateUrl: './calendar.html',
})
export class Calendar {
  readonly CalendarView = CalendarView;
  view: CalendarView = CalendarView.Month;
  activeDayIsOpen = true;
  viewDate = new Date();
  events: CalendarEvent[] = [
    {
      start: new Date(),
      title: 'An event',
    },
  ];

  setView(view: CalendarView) {
    this.view = view;
  }
  closeOpenMonthViewDay() {
    this.activeDayIsOpen = false;
  }
}
