import { Component, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Button } from '../../components/button/button';

@Component({
  imports: [RouterLink, Button],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  protected readonly isMdpHidden = signal(true);

  protected togglePassword() {
    this.isMdpHidden.update((isHidden) => !isHidden);
  }
}
