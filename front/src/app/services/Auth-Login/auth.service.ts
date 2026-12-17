import { Service, signal } from '@angular/core';

@Service()
export class AuthService {
  isLoggedIn = signal(false);

  logout() {
    this.isLoggedIn.set(false);
  }
  login() {
    this.isLoggedIn.set(true);
  }
}
