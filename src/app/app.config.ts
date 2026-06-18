import { ApplicationConfig, provideZoneChangeDetection, isDevMode, LOCALE_ID } from '@angular/core';
import { provideRouter, withPreloading, PreloadAllModules, withViewTransitions } from '@angular/router';
import { provideHttpClient, withInterceptors, withFetch } from '@angular/common/http';
import { provideClientHydration, withEventReplay } from '@angular/platform-browser';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideStore } from '@ngrx/store';
import { provideEffects } from '@ngrx/effects';
import { provideStoreDevtools } from '@ngrx/store-devtools';
import { routes } from './app.routes';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { errorInterceptor } from './core/interceptors/error.interceptor';
import { cacheInterceptor } from './core/interceptors/cache.interceptor';
import { retryInterceptor } from './core/interceptors/retry.interceptor';
import { loggingInterceptor } from './core/interceptors/logging.interceptor';
import { loaderInterceptor } from './core/interceptors/loader.interceptor';
import { APP_CONFIG, API_BASE_URL_TOKEN } from './core/tokens/injection.tokens';
import { defaultAppConfig } from './core/config/app.config';
import { employeeReducer, employeeFeatureKey } from './core/state/ngrx/employee.reducer';
import { EmployeeEffects } from './core/state/ngrx/employee.effects';
import { API_BASE_URL } from './core/constants/api.constants';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideRouter(routes, withPreloading(PreloadAllModules), withViewTransitions()),
    provideHttpClient(
      withFetch(),
      withInterceptors([
        loaderInterceptor,
        loggingInterceptor,
        authInterceptor,
        retryInterceptor,
        cacheInterceptor,
        errorInterceptor,
      ]),
    ),
    provideClientHydration(withEventReplay()),
    provideAnimationsAsync(),
    provideStore({ [employeeFeatureKey]: employeeReducer }),
    provideEffects([EmployeeEffects]),
    provideStoreDevtools({ maxAge: 25, logOnly: !isDevMode() }),
    { provide: APP_CONFIG, useValue: defaultAppConfig },
    { provide: API_BASE_URL_TOKEN, useValue: API_BASE_URL },
    { provide: LOCALE_ID, useValue: 'en' },
  ],
};
