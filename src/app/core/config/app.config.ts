import { AppConfig } from '../tokens/injection.tokens';
import { API_BASE_URL } from '../constants/api.constants';

export const defaultAppConfig: AppConfig = {
  apiBaseUrl: API_BASE_URL,
  enableMockApi: true,
  tokenRefreshThresholdMs: 60_000,
  defaultLocale: 'en',
  featureFlags: {
    analytics: true,
    workflow: true,
    chat: true,
    darkMode: true,
    microFrontend: false,
  },
};
