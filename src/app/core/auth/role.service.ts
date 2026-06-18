/**
 * role.service.ts — Role-Based Access Control (RBAC)
 *
 * Purpose:
 * Evaluates user roles for navigation, guards, and feature visibility.
 *
 * Enterprise use case:
 * HRMS roles: Admin, HR, Manager, Employee — each sees different menus.
 *
 * Benefits:
 * - Simpler than permissions for coarse-grained access
 * - Works with roleGuard on routes
 *
 * Drawbacks:
 * - Role explosion in large orgs (prefer permissions + ABAC)
 *
 * Alternative:
 * Azure AD / Okta groups mapped to app roles at login.
 */
import { Injectable, inject } from '@angular/core';
import { AuthStateService } from '../state/auth-state.service';
import { UserRole } from '../enums/user-role.enum';

@Injectable({ providedIn: 'root' })
export class RoleService {
  private readonly authState = inject(AuthStateService);

  getCurrentRole(): string | null {
    return this.authState.role();
  }

  hasRole(role: UserRole | string): boolean {
    return this.authState.hasRole(role);
  }

  hasAnyRole(roles: (UserRole | string)[]): boolean {
    return this.authState.hasAnyRole(roles);
  }

  isAdmin(): boolean {
    return this.authState.isAdmin();
  }

  isManagerOrAbove(): boolean {
    return this.hasAnyRole([UserRole.Admin, UserRole.HR, UserRole.Manager]);
  }
}
