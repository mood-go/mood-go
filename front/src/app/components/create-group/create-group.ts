import { Component, input, output, Output, WritableSignal } from '@angular/core';
import { Modal } from '../modal/modal';
import { Button } from '../button/button';

@Component({
  imports: [Modal, Button],
  selector: 'app-create-group',
  styleUrl: './create-group.css',
  templateUrl: './create-group.html',
})
export class CreateGroup {
  isOpen = input.required<WritableSignal<boolean>>();
  toggleOpen = output();
}
