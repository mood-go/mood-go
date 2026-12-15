import { Component, input } from '@angular/core';
import { Group } from '../../models/group.model';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-group-card',
  styleUrl: './group-card.css',
  templateUrl: './group-card.html',
})
export class GroupCard {
  readonly group = input.required<Group>();
}
