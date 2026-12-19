import { Component, signal, inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../../services/Auth-Login/auth.service';
import { LoginModel } from '../../../models/Auth-Login/user.model';
import { FormField, FormRoot, required, form } from '@angular/forms/signals';

@Component({
  imports: [RouterLink, FormRoot, FormField],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  readonly loginError = signal<string>('');
  protected readonly isMdpHidden = signal(true);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  protected togglePassword() {
    this.isMdpHidden.update((isHidden) => !isHidden);
  }
  user = signal<LoginModel>({
    email: '',
    password: '',
  });

  loginForm = form(
    this.user,
    (path) => {
      required(path.email, { message: "L'email est obligatoire." });
      required(path.password, { message: 'Le mot de passe est obligatoire.' });
    },
    { submission: { action: async () => this.send() } },
  );

  private async send(): Promise<void> {
    this.loginError.set('');
    const email = this.user().email;
    const password = this.user().password;
    const isLogged = await this.authService.login(email, password);
    if (!isLogged) {
      this.loginError.set('Email ou mot de passe incorrect.');
      return;
    }
    await this.router.navigate(['/profil']);
  }
}
