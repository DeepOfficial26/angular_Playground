import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

/**
 * Auth guard - demonstrates:
 * - Route guards
 * - Functional guards (Angular 15+)
 * - Redirect patterns
 */
export const authGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  // Mock auth check - in real app, check auth service
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  
  if (!isAuthenticated) {
    router.navigate(['/login']);
    return false;
  }
  
  return true;
};
