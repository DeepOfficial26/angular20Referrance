import { Component, ChangeDetectionStrategy, inject, signal, computed, viewChild } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { UpperCasePipe } from '@angular/common';
import { MatSidenavModule, MatSidenav } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatListModule } from '@angular/material/list';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDividerModule } from '@angular/material/divider';
import { BreakpointObserver, Breakpoints } from '@angular/cdk/layout';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { I18nService, SupportedLocale } from '../../../core/services/i18n.service';
import { ThemeService } from '../../../core/services/theme.service';
import { AuthStateService } from '../../../core/state/auth-state.service';
import { AuthService } from '../../../core/auth/auth.service';
import { EventBusService } from '../../../core/services/event-bus.service';
import { Router } from '@angular/router';
import { HasPermissionDirective } from '../../directives/has-permission.directive';
import { IfRoleDirective } from '../../directives/if-role.directive';
import { UserRole } from '../../../core/enums/user-role.enum';

interface NavItem {
  label: string;
  route: string;
  icon: string;
  permission?: string;
  roles?: UserRole[];
}

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    UpperCasePipe,
    MatSidenavModule,
    MatToolbarModule,
    MatListModule,
    MatIconModule,
    MatButtonModule,
    MatMenuModule,
    MatBadgeModule,
    MatDividerModule,
    HasPermissionDirective,
    IfRoleDirective,
  ],
  templateUrl: './main-layout.component.html',
  styleUrl: './main-layout.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MainLayoutComponent {
  private readonly breakpoint = inject(BreakpointObserver);
  private readonly i18n = inject(I18nService);
  private readonly theme = inject(ThemeService);
  private readonly authState = inject(AuthStateService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly eventBus = inject(EventBusService);

  readonly sidenav = viewChild.required<MatSidenav>('sidenav');
  readonly notificationCount = signal(3);
  readonly isHandset = toSignal(
    this.breakpoint.observe(Breakpoints.Handset).pipe(map((r) => r.matches)),
    { initialValue: false },
  );

  readonly user = this.authState.user;
  readonly locales: SupportedLocale[] = ['en', 'hi', 'mr'];

  readonly navItems: NavItem[] = [
    { label: 'nav.dashboard', route: '/dashboard', icon: 'dashboard' },
    { label: 'nav.employees', route: '/employees', icon: 'people', permission: 'employees:read' },
    { label: 'nav.departments', route: '/departments', icon: 'business', permission: 'departments:read' },
    { label: 'nav.projects', route: '/projects', icon: 'folder', permission: 'projects:read' },
    { label: 'nav.tasks', route: '/tasks', icon: 'task', permission: 'tasks:read' },
    { label: 'nav.attendance', route: '/attendance', icon: 'schedule' },
    { label: 'nav.reports', route: '/reports', icon: 'assessment', permission: 'reports:read' },
    { label: 'nav.settings', route: '/settings', icon: 'settings' },
  ];

  readonly adminItems: NavItem[] = [
    { label: 'Audit Logs', route: '/audit-logs', icon: 'history', roles: [UserRole.Admin] },
    { label: 'Workflow', route: '/workflow', icon: 'account_tree', roles: [UserRole.Admin, UserRole.HR] },
    { label: 'Analytics', route: '/analytics', icon: 'analytics', roles: [UserRole.Admin, UserRole.Manager] },
  ];

  translate(key: string): string {
    return this.i18n.translate(key);
  }

  setLocale(locale: SupportedLocale): void {
    this.i18n.setLocale(locale);
  }

  toggleTheme(): void {
    this.theme.toggleDarkMode();
  }

  logout(): void {
    this.auth.logout();
    this.authState.clear();
    this.router.navigate(['/auth/login']);
  }

  toggleSidenav(): void {
    this.sidenav().toggle();
  }
}
