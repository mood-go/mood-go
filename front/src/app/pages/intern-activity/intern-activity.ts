import { Component, signal } from '@angular/core';
import { FilterList } from '../../components/filter-list/filter-list';
import { InternList } from '../../components/intern-list/intern-list';
import { Filter, filterDefault } from '../../models/filter.model';
@Component({
  imports: [FilterList, InternList],
  selector: 'app-intern-activity',
  styleUrl: './intern-activity.css',
  templateUrl: './intern-activity.html',
})
export class InternActivity {
  filter = signal<Filter>(filterDefault);
}
