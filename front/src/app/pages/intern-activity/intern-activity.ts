import { Component, signal } from '@angular/core';
import { InternList } from '../../components/intern-list/intern-list';
import { FilterList } from '../../components/filter-list/filter-list';
import { Filter, filterDefault } from '../../models/filter.model';
@Component({
  imports: [InternList, FilterList],
  selector: 'app-intern-activity',
  styleUrl: './intern-activity.css',
  templateUrl: './intern-activity.html',
})
export class InternActivity {
  filter = signal<Filter>(filterDefault);
}
