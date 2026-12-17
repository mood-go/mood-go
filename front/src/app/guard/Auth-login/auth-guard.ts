import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';

const isLoggedIn = true;

export const authGuard: CanActivateFn = (route, state) => {
  if (isLoggedIn) {
    return true;
  }
  return inject(Router).parseUrl('/connexion');
};
