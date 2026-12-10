import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Modal } from '../../components/modal/modal';

@Component({
  imports: [RouterLink, Modal],
  selector: 'app-home',
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
  isOpen = signal(false);
  open() {
    this.isOpen.set(true)
  }
}
