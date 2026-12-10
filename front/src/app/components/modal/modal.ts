import { Component, input, WritableSignal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-modal',
  styleUrl: './modal.css',
  templateUrl: './modal.html',
})
export class Modal {
  isOpen = input.required<WritableSignal<boolean>>();

  close() {
    this.isOpen().set(false);
  }
}
