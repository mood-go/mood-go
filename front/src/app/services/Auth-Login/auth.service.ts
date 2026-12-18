import { computed, Service, signal } from '@angular/core';
import { users } from '../../data/users.data';

@Service()
export class AuthService {
  readonly token = signal<string | null>(null);
  readonly isLoggedIn = computed(() => this.token() !== null);

  logout() {
    this.token.set(null);
  }

  async login(email: string, password: string): Promise<boolean> {
    const user = users.find(
      (el) => el.email.toLowerCase() === email.toLowerCase() && el.password === password,
    );
    if (!user) {
      return false;
    }
    this.token.set(`${user.id}`);
    return true;
  }
}
