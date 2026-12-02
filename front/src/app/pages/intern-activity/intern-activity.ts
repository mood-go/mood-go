import { Component } from '@angular/core';
import { FilterList } from '../../components/filter-list/filter-list';
import { InternList } from '../../components/intern-list/intern-list';
@Component({
  imports: [FilterList, InternList],
  selector: 'app-intern-activity',
  styleUrl: './intern-activity.css',
  templateUrl: './intern-activity.html',
})
export class InternActivity {}
