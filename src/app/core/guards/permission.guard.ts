import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStateService } from '../state/auth-state.service';

export const permissionGuard = (requiredPermissions: string[]): CanActivateFn => {
  return () => {
    const authState = inject(AuthStateService);
    const router = inject(Router);

    const hasAccess = requiredPermissions.every((p) => authState.hasPermission(p));
    if (hasAccess) {
      return true;
    }

    return router.createUrlTree(['/dashboard'], {
      queryParams: { error: 'insufficient-permissions' },
    });
  };
};
