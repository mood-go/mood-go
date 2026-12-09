import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';


@Component({
  imports: [RouterLink],
  selector: 'app-select-link',
  styleUrl: './select-link.css',
  templateUrl: './select-link.html',
})
export class SelectLink {
  nameLink = input.required<string>();
  methodLink = input.required<() => void>();
  nameRouterLink = input.required<string>();

}
