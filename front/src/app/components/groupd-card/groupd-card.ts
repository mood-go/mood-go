import { Component, input } from '@angular/core';
import { Group } from '../../models/group.model';
import { DatePipe } from '@angular/common';

@Component({
  imports: [DatePipe],
  selector: 'app-groupd-card',
  styleUrl: './groupd-card.css',
  templateUrl: './groupd-card.html',
})
export class GroupdCard {
  readonly group = input.required<Group>();
}
