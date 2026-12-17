import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/Auth-Login/auth.service';

@Component({
  imports: [RouterLink],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  protected readonly isMdpHidden = signal(true);
  protected authService = inject(AuthService);
  private readonly router = inject(Router);

  protected togglePassword() {
    this.isMdpHidden.update((isHidden) => !isHidden);
  }
  protected login() {
    this.authService.login();
  }
}
