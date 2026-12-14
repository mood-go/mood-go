import { Component, input, WritableSignal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-modal',
  styleUrl: './modal.css',
  templateUrl: './modal.html',
  host: {
    '(document:keydown)': 'onEscapeKey($event)',
  },
})
export class Modal {
  isOpen = input.required<WritableSignal<boolean>>();

  close() {
    this.isOpen().set(false);
  }

  onOutsideClick(event: Event) {
    if ((event.target as HTMLElement).classList.value === 'modal-backdrop') {
      this.close();
    }
  }

  onEscapeKey(event: KeyboardEvent) {
    if (event.key === 'Escape') {
      this.close();
    }
  }
}
