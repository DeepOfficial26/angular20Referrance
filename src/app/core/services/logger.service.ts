/**
 * logger.service.ts — Application-wide Logging
 *
 * Purpose:
 * Structured logging with environment-aware verbosity.
 *
 * Enterprise use case:
 * Debug API failures in dev; send errors to Sentry/Datadog in prod.
 *
 * Benefits:
 * - Single place to swap console → remote logging
 * - Respects environment.enableLogging flag
 *
 * Alternative:
 * ngx-logger, Angular's provideBrowserGlobalErrorListeners
 */
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';

export type LogLevel = 'debug' | 'info' | 'warn' | 'error';

@Injectable({ providedIn: 'root' })
export class LoggerService {
  private readonly enabled = environment.enableLogging;

  debug(message: string, context?: unknown): void {
    this.log('debug', message, context);
  }

  info(message: string, context?: unknown): void {
    this.log('info', message, context);
  }

  warn(message: string, context?: unknown): void {
    this.log('warn', message, context);
  }

  error(message: string, context?: unknown): void {
    this.log('error', message, context);
  }

  private log(level: LogLevel, message: string, context?: unknown): void {
    if (!this.enabled && level === 'debug') return;
    const prefix = `[EWMP ${level.toUpperCase()}]`;
    if (context !== undefined) {
      console[level](prefix, message, context);
    } else {
      console[level](prefix, message);
    }
  }
}
