import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  imports: [RouterLink],
  selector: 'app-loading-failed',
  styleUrl: './loading-failed.css',
  templateUrl: './loading-failed.html',
})
export class LoadingFailed {
  pageName = input.required<string>();

  reload() {
    window.location.reload();
  }
}
