import { Service, signal } from '@angular/core';

@Service()
export class AuthService {
  isLoggedIn = signal(true);

  logout() {
    this.isLoggedIn.set(false);
  }
  login() {
    this.isLoggedIn.set(true);
  }
}
