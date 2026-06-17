import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of, tap } from 'rxjs';

const cache = new Map<string, { data: unknown; expiry: number }>();
const CACHE_TTL_MS = 60_000;

export const cacheInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.method !== 'GET') {
    return next(req);
  }

  const cacheKey = req.urlWithParams;
  const cached = cache.get(cacheKey);

  if (cached && cached.expiry > Date.now()) {
    return of(new HttpResponse({ body: cached.data, status: 200 }));
  }

  return next(req).pipe(
    tap((event) => {
      if (event instanceof HttpResponse) {
        cache.set(cacheKey, { data: event.body, expiry: Date.now() + CACHE_TTL_MS });
      }
    }),
  );
};

export function clearHttpCache(): void {
  cache.clear();
}
