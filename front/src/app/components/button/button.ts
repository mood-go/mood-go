import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-button',
  styleUrl: './button.css',
  templateUrl: './button.html',
})
export class Button {
  text = input.required<string>();
  type = input<'primary' | 'ghost' | 'outline'>('primary');
  iconPosition = input<'left' | 'right'>('right');
}
