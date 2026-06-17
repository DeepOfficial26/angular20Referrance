import { Injectable, computed, inject, signal } from '@angular/core';
import { User } from '../models/user.model';
import { AuthService } from '../auth/auth.service';
import { UserRole } from '../enums/user-role.enum';

@Injectable({ providedIn: 'root' })
export class AuthStateService {
  private readonly authService = inject(AuthService);

  private readonly _user = signal<User | null>(this.authService.getStoredUser());
  private readonly _loading = signal(false);

  readonly user = this._user.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly isAuthenticated = computed(() => !!this._user());
  readonly role = computed(() => this._user()?.role ?? null);
  readonly permissions = computed(() => this._user()?.permissions ?? []);

  readonly isAdmin = computed(() => this.role() === UserRole.Admin);
  readonly isHR = computed(() => this.role() === UserRole.HR);
  readonly isManager = computed(() => this.role() === UserRole.Manager);

  setUser(user: User | null): void {
    this._user.set(user);
  }

  setLoading(loading: boolean): void {
    this._loading.set(loading);
  }

  hasPermission(permission: string): boolean {
    const perms = this.permissions();
    return perms.includes('*') || perms.includes(permission);
  }

  hasRole(role: UserRole | string): boolean {
    return this.role() === role;
  }

  hasAnyRole(roles: (UserRole | string)[]): boolean {
    const current = this.role();
    return current ? roles.includes(current) : false;
  }

  canAccess(attributes: { departmentId?: string; ownerId?: string }): boolean {
    const user = this._user();
    if (!user) return false;
    if (this.isAdmin()) return true;
    if (attributes.ownerId && attributes.ownerId === user.id) return true;
    if (attributes.departmentId && attributes.departmentId === user.departmentId) {
      return this.isManager() || this.isHR();
    }
    return false;
  }

  clear(): void {
    this._user.set(null);
  }
}
