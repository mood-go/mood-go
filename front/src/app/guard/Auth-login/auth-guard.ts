import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../../services/Auth-Login/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const auth = authService.isLoggedIn();

  if (auth) {
    return true;
  }
  return inject(Router).parseUrl('/connexion');
};
