/**
 * environment.ts — Development Environment Configuration
 *
 * Purpose:
 * Centralizes environment-specific values (API URL, feature flags, logging).
 *
 * When to use:
 * Import in app.config.ts and services that need environment-aware behavior.
 * Never import environment.prod.ts directly in feature code.
 *
 * Enterprise use case:
 * Different API endpoints per tenant/stage (dev, staging, prod).
 *
 * Benefits:
 * - Single source of truth for config
 * - Tree-shaken in production builds via file replacement
 *
 * Drawbacks:
 * - Must rebuild to change values (unlike runtime config)
 *
 * Alternative:
 * Runtime config loaded from /assets/config.json for multi-tenant SaaS.
 *
 * Performance:
 * Static values — zero runtime overhead.
 */
export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:3000',
  enableLogging: true,
  enableMockApi: true,
  tokenRefreshThresholdMs: 60_000,
  defaultPageSize: 25,
  featureFlags: {
    analytics: true,
    workflow: true,
    chat: true,
    darkMode: true,
    leaveManagement: true,
  },
};
