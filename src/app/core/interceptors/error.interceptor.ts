import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, throwError } from 'rxjs';
import { EventBusService } from '../services/event-bus.service';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const eventBus = inject(EventBusService);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      eventBus.emit('http:error', {
        status: error.status,
        message: error.error?.message ?? error.message,
        url: req.url,
      });
      return throwError(() => error);
    }),
  );
};
