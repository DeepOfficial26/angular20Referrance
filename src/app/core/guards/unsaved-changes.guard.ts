/**
 * unsaved-changes.guard.ts — Prevent Accidental Navigation Away
 *
 * Purpose:
 * Blocks route exit when a form has unsaved changes (CanDeactivate).
 *
 * Enterprise use case:
 * Long ERP forms (employee onboarding) — warn before losing data.
 *
 * Usage:
 * Implement HasUnsavedChanges interface on component, add canDeactivate guard.
 *
 * Alternative:
 * Auto-save draft to localStorage every 30s (better UX for long forms).
 */
import { CanDeactivateFn } from '@angular/router';

export interface HasUnsavedChanges {
  hasUnsavedChanges(): boolean;
}

export const unsavedChangesGuard: CanDeactivateFn<HasUnsavedChanges> = (component) => {
  if (!component?.hasUnsavedChanges?.()) {
    return true;
  }
  return confirm('You have unsaved changes. Leave anyway?');
};
