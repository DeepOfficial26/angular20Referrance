/**
 * loader.interceptor.ts — Global Loading State per HTTP Request
 *
 * Purpose:
 * Increments LoaderService counter on request start, decrements on finalize.
 *
 * Response Lifecycle:
 * finalize() runs on success AND error — prevents stuck loader.
 *
 * Enterprise use case:
 * Show spinner during payroll export (30s+ API calls).
 *
 * Performance:
 * Reference counting — 5 parallel requests = 1 loader until all complete.
 *
 * Alternative:
 * Per-component loading signals (finer control, more boilerplate).
 */
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize } from 'rxjs';
import { LoaderService } from '../services/loader.service';

export const loaderInterceptor: HttpInterceptorFn = (req, next) => {
  const loader = inject(LoaderService);

  if (req.headers.has('X-Skip-Loader')) {
    return next(req);
  }

  loader.show();

  return next(req).pipe(
    finalize(() => loader.hide()),
  );
};
