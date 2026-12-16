import { Component, inject } from '@angular/core';
import { StatCard } from '../../components/dashboard/stat-card/stat-card';
import { CollaboEventListItem } from '../../components/dashboard/collabo-event-list-item/collabo-event-list-item';

@Component({
  selector: 'app-dahsboard',
  styleUrl: './dahsboard.css',
  templateUrl: './dahsboard.html',
  imports: [StatCard, CollaboEventListItem],
})
export class Dahsboard {

}
