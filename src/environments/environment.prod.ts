/**
 * environment.prod.ts — Production Environment Configuration
 *
 * Purpose:
 * Production-safe defaults. Replaces environment.ts during `ng build --configuration production`.
 *
 * Enterprise use case:
 * Point to production API gateway, disable verbose logging.
 *
 * Angular best practice:
 * Use fileReplacements in angular.json — never commit secrets here.
 * Use CI/CD variables or Azure Key Vault for sensitive values.
 */
export const environment = {
  production: true,
  apiBaseUrl: 'https://api.ewmp.example.com',
  enableLogging: false,
  enableMockApi: false,
  tokenRefreshThresholdMs: 60_000,
  defaultPageSize: 25,
  featureFlags: {
    analytics: true,
    workflow: true,
    chat: false,
    darkMode: true,
    leaveManagement: true,
  },
};
