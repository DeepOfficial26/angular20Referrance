import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthStateService } from '../state/auth-state.service';
import { UserRole } from '../enums/user-role.enum';

export const roleGuard = (allowedRoles: (UserRole | string)[]): CanActivateFn => {
  return () => {
    const authState = inject(AuthStateService);
    const router = inject(Router);

    if (authState.hasAnyRole(allowedRoles)) {
      return true;
    }

    return router.createUrlTree(['/dashboard'], {
      queryParams: { error: 'forbidden' },
    });
  };
};
