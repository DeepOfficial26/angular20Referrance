/**
 * permission.service.ts — RBAC Permission Evaluation
 *
 * Purpose:
 * Centralizes permission checks used by guards, directives, and components.
 *
 * Access Control Flow:
 * 1. User logs in → permissions array stored in session
 * 2. Route guard calls hasPermission('employees:write')
 * 3. *appHasPermission directive hides UI elements
 * 4. Component double-checks before destructive actions
 *
 * Enterprise use case:
 * Fine-grained ACL in ERP (e.g., 'invoices:approve:region-west').
 *
 * Benefits:
 * - Consistent permission logic everywhere
 * - Easy to swap for server-side permission fetch
 *
 * Drawbacks:
 * - Client checks are UX only; API must enforce authorization
 *
 * Alternative:
 * CASL ability library for complex ABAC rules.
 */
import { Injectable, inject, computed } from '@angular/core';
import { AuthStateService } from '../state/auth-state.service';
import { Permission } from '../enums/user-role.enum';

@Injectable({ providedIn: 'root' })
export class PermissionService {
  private readonly authState = inject(AuthStateService);

  readonly permissions = computed(() => this.authState.permissions());

  /** Returns true if user has wildcard (*) or specific permission. */
  hasPermission(permission: string): boolean {
    return this.authState.hasPermission(permission);
  }

  hasAll(permissions: string[]): boolean {
    return permissions.every((p) => this.hasPermission(p));
  }

  hasAny(permissions: string[]): boolean {
    return permissions.some((p) => this.hasPermission(p));
  }

  canReadEmployees(): boolean {
    return this.hasAny([Permission.EmployeesRead, Permission.All]);
  }

  canWriteEmployees(): boolean {
    return this.hasAny([Permission.EmployeesWrite, Permission.All]);
  }
}
