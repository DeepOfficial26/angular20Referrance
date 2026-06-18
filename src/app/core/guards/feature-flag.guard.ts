/**
 * feature-flag.guard.ts — Feature Toggle Route Protection
 *
 * Purpose:
 * Blocks routes when a feature flag is disabled in environment/config.
 *
 * Enterprise use case:
 * Gradual rollout of Leave Management module to beta tenants.
 *
 * Alternative:
 * LaunchDarkly / Azure App Configuration for runtime flags.
 */
import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { FeatureFlagService } from '../services/feature-flag.service';

export const featureFlagGuard = (flag: string): CanActivateFn => {
  return () => {
    const flags = inject(FeatureFlagService);
    const router = inject(Router);

    if (flags.isEnabled(flag)) {
      return true;
    }

    return router.createUrlTree(['/dashboard'], {
      queryParams: { error: 'feature-disabled' },
    });
  };
};
