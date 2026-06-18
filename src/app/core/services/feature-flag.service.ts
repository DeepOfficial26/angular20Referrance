/**
 * feature-flag.service.ts — Runtime Feature Toggles
 *
 * Purpose:
 * Central feature flag evaluation for guards, directives, and components.
 *
 * Benefits:
 * - Same flags in environment.ts and runtime overrides
 * - Signal-ready for reactive UI
 *
 * Scalability:
 * Replace static config with remote flag service for multi-tenant SaaS.
 */
import { Injectable, signal, computed } from '@angular/core';
import { environment } from '../../../environments/environment';

@Injectable({ providedIn: 'root' })
export class FeatureFlagService {
  private readonly _flags = signal<Record<string, boolean>>({ ...environment.featureFlags });

  readonly flags = this._flags.asReadonly();

  isEnabled(flag: string): boolean {
    return this._flags()[flag] ?? false;
  }

  setFlag(flag: string, enabled: boolean): void {
    this._flags.update((current) => ({ ...current, [flag]: enabled }));
  }

  enabledFlags = computed(() =>
    Object.entries(this._flags())
      .filter(([, v]) => v)
      .map(([k]) => k),
  );
}
