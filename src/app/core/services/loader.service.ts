/**
 * loader.service.ts — Global HTTP Loading Indicator
 *
 * Purpose:
 * Tracks in-flight HTTP requests to show/hide global loader.
 * Used by loaderInterceptor — increments counter per request.
 *
 * Enterprise use case:
 * Prevent double-submit on slow ERP save operations.
 *
 * Benefits:
 * - Signal-based — no manual subscribe in components
 * - Reference counting handles parallel requests correctly
 *
 * Performance:
 * computed() only re-evaluates when activeRequests signal changes.
 */
import { Injectable, computed, signal } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class LoaderService {
  private readonly _activeRequests = signal(0);

  readonly isLoading = computed(() => this._activeRequests() > 0);
  readonly activeCount = this._activeRequests.asReadonly();

  show(): void {
    this._activeRequests.update((n) => n + 1);
  }

  hide(): void {
    this._activeRequests.update((n) => Math.max(0, n - 1));
  }

  reset(): void {
    this._activeRequests.set(0);
  }
}
