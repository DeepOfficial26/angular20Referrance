/**
 * logging.interceptor.ts — HTTP Request/Response Audit Trail
 *
 * Purpose:
 * Logs every HTTP call in development for debugging.
 *
 * Request Lifecycle:
 * 1. Interceptor receives HttpRequest
 * 2. tap() logs method + URL before send
 * 3. tap() logs status on response
 *
 * Enterprise use case:
 * Compliance audit trails — extend to send to SIEM in production.
 *
 * Performance:
 * Disabled in production via LoggerService (no-op debug logs).
 *
 * Alternative:
 * OpenTelemetry HTTP instrumentation for distributed tracing.
 */
import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { tap, finalize } from 'rxjs';
import { LoggerService } from '../services/logger.service';

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const logger = inject(LoggerService);
  const started = Date.now();

  logger.debug(`→ ${req.method} ${req.urlWithParams}`);

  return next(req).pipe(
    tap({
      next: (event) => {
        if (event.type === 4) {
          logger.debug(`← ${req.method} ${req.urlWithParams} (${Date.now() - started}ms)`);
        }
      },
      error: (err) => {
        logger.error(`✗ ${req.method} ${req.urlWithParams}`, err);
      },
    }),
    finalize(() => {
      logger.debug(`■ ${req.method} ${req.urlWithParams} finalized`);
    }),
  );
};
