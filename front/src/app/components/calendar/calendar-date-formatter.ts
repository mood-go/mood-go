import { formatDate } from '@angular/common';
import { Injectable } from '@angular/core';
import { CalendarDateFormatter, DateFormatterParams } from 'angular-calendar';

@Injectable()
export class FrenchCalendarDateFormatter extends CalendarDateFormatter {
  override weekViewHour({ date, locale }: DateFormatterParams): string {
    return formatDate(date, 'H', locale ?? 'fr') + 'h';
  }

  override dayViewHour({ date, locale }: DateFormatterParams): string {
    return formatDate(date, 'H', locale ?? 'fr') + 'h';
  }
}
