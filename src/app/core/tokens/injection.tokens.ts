import { InjectionToken } from '@angular/core';

export interface AppConfig {
  apiBaseUrl: string;
  enableMockApi: boolean;
  tokenRefreshThresholdMs: number;
  defaultLocale: string;
  featureFlags: Record<string, boolean>;
}

export const APP_CONFIG = new InjectionToken<AppConfig>('APP_CONFIG');

export const API_BASE_URL_TOKEN = new InjectionToken<string>('API_BASE_URL');
