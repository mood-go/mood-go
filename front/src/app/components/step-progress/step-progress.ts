import { Component , input, computed } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-step-progress',
  styleUrl: './step-progress.css',
  templateUrl: './step-progress.html',
})
export class StepProgress {
  
   current = input.required<number>();
  
  total = input.required<number>();

  // [1, 2, 3, 4] pour dessiner une barre par étape
  protected steps = computed(() => Array.from({ length: this.total() }, (_, index) => index + 1));
}
