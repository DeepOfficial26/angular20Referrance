/**
 * regex.constants.ts — Centralized Validation Patterns
 *
 * Purpose:
 * Single source for email, phone, password regex used by validators.
 *
 * Enterprise use case:
 * Country-specific phone patterns — extend per locale.
 */
export const REGEX = {
  EMAIL: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
  PHONE_IN: /^[6-9]\d{9}$/,
  PASSWORD_STRONG: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/,
  USERNAME: /^[a-zA-Z0-9_]{3,20}$/,
  EMPLOYEE_CODE: /^EMP-\d{5}$/,
} as const;
