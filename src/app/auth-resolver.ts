import { inject } from '@angular/core';
import { ResolveFn, Router, UrlTree } from '@angular/router';
import { AuthService } from './services/auth/auth';

export const authResolver: ResolveFn<boolean | UrlTree> = () => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const token = authService.getToken();
  if (token) {
    return true;
  }
  return router.parseUrl('/login');
};