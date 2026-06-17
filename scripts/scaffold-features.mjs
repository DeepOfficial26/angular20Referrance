#!/usr/bin/env node
import { mkdirSync, writeFileSync, existsSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const srcRoot = join(__dirname, '..', 'src', 'app', 'features');

const features = [
  { name: 'auth', title: 'Authentication', hasChildRoutes: true },
  { name: 'dashboard', title: 'Dashboard' },
  { name: 'employee', title: 'Employees' },
  { name: 'department', title: 'Departments' },
  { name: 'attendance', title: 'Attendance' },
  { name: 'project', title: 'Projects' },
  { name: 'task', title: 'Tasks' },
  { name: 'reports', title: 'Reports' },
  { name: 'notifications', title: 'Notifications' },
  { name: 'settings', title: 'Settings' },
  { name: 'audit-logs', title: 'Audit Logs' },
  { name: 'workflow', title: 'Workflow' },
  { name: 'analytics', title: 'Analytics' },
];

const pascal = (s) => s.split('-').map((w) => w[0].toUpperCase() + w.slice(1)).join('');
const camel = (s) => s.replace(/-([a-z])/g, (_, c) => c.toUpperCase());

for (const feature of features) {
  const dir = join(srcRoot, feature.name);
  const pc = pascal(feature.name);
  const selector = `app-${feature.name}`;

  mkdirSync(dir, { recursive: true });

  const routesContent =
    feature.name === 'auth'
      ? `import { Routes } from '@angular/router';
import { guestGuard } from '../../core/guards/auth.guard';

export const AUTH_ROUTES: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {
    path: 'login',
    canActivate: [guestGuard],
    loadComponent: () => import('./login/login.component').then((m) => m.LoginComponent),
  },
  {
    path: 'register',
    canActivate: [guestGuard],
    loadComponent: () => import('./register/register.component').then((m) => m.RegisterComponent),
  },
];
`
      : `import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const ${pc.toUpperCase()}_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./${feature.name}.component').then((m) => m.${pc}Component),
    canActivate: [authGuard],
  },
];
`;

  writeFileSync(join(dir, `${feature.name}.routes.ts`), routesContent);

  if (feature.name !== 'auth') {
    writeFileSync(
      join(dir, `${feature.name}.component.ts`),
      `import { Component, ChangeDetectionStrategy, inject, OnInit } from '@angular/core';
import { I18nService } from '../../core/services/i18n.service';

@Component({
  selector: '${selector}',
  standalone: true,
  templateUrl: './${feature.name}.component.html',
  styleUrl: './${feature.name}.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ${pc}Component implements OnInit {
  private readonly i18n = inject(I18nService);
  readonly title = '${feature.title}';

  ngOnInit(): void {
    // Feature lifecycle hook — extend per module
    void this.i18n;
  }
}
`,
    );

    writeFileSync(
      join(dir, `${feature.name}.component.html`),
      `<section class="feature-page" aria-labelledby="${camel(feature.name)}Heading">
  <header class="feature-header">
    <h1 id="${camel(feature.name)}Heading">{{ title }}</h1>
    <p class="subtitle">EWMP ${feature.title} module — enterprise reference implementation</p>
  </header>

  @defer (on viewport) {
    <div class="feature-content">
      <p>Lazy-loaded ${feature.title} feature with signals, RxJS, and OnPush change detection.</p>
    </div>
  } @placeholder {
    <app-skeleton width="100%" height="120px" />
  } @loading (minimum 200ms) {
    <p role="status">Loading ${feature.title.toLowerCase()}...</p>
  } @error {
    <p role="alert">Failed to load ${feature.title.toLowerCase()} module.</p>
  }
</section>
`,
    );

    writeFileSync(
      join(dir, `${feature.name}.component.scss`),
      `.feature-page { padding: 1.5rem; }
.feature-header { margin-bottom: 1.5rem; }
.subtitle { color: var(--ewmp-text-secondary, #666); }
`,
    );
  }

  if (feature.name === 'auth') {
    const loginDir = join(dir, 'login');
    mkdirSync(loginDir, { recursive: true });
    writeFileSync(
      join(loginDir, 'login.component.ts'),
      `import { Component, ChangeDetectionStrategy, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router, ActivatedRoute, RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { AuthService } from '../../../core/auth/auth.service';
import { AuthStateService } from '../../../core/state/auth-state.service';
import { AutoFocusDirective } from '../../../shared/directives/auto-focus.directive';
import { passwordMatchValidator } from '../../../shared/validators/custom.validators';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    RouterLink,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    AutoFocusDirective,
  ],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoginComponent {
  private readonly fb = inject(FormBuilder);
  private readonly auth = inject(AuthService);
  private readonly authState = inject(AuthStateService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    username: ['admin', Validators.required],
    password: ['password123', Validators.required],
  });

  submit(): void {
    if (this.form.invalid) return;
    this.loading.set(true);
    this.error.set(null);
    this.auth.login(this.form.getRawValue()).subscribe({
      next: (res) => {
        this.authState.setUser(res.user);
        const returnUrl = this.route.snapshot.queryParamMap.get('returnUrl') ?? '/dashboard';
        this.router.navigateByUrl(returnUrl);
      },
      error: () => {
        this.error.set('Invalid credentials. Try admin / password123');
        this.loading.set(false);
      },
      complete: () => this.loading.set(false),
    });
  }
}
`,
    );
    writeFileSync(
      join(loginDir, 'login.component.html'),
      `<div class="auth-container">
  <mat-card class="auth-card">
    <mat-card-header>
      <mat-card-title>EWMP Sign In</mat-card-title>
      <mat-card-subtitle>Enterprise Workforce Management Platform</mat-card-subtitle>
    </mat-card-header>
    <mat-card-content>
      <form [formGroup]="form" (ngSubmit)="submit()">
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Username</mat-label>
          <input matInput formControlName="username" appAutoFocus autocomplete="username" />
        </mat-form-field>
        <mat-form-field appearance="outline" class="full-width">
          <mat-label>Password</mat-label>
          <input matInput type="password" formControlName="password" autocomplete="current-password" />
        </mat-form-field>
        @if (error()) {
          <p class="error" role="alert">{{ error() }}</p>
        }
        <button mat-flat-button color="primary" type="submit" [disabled]="loading() || form.invalid">
          @if (loading()) { Signing in... } @else { Sign In }
        </button>
      </form>
    </mat-card-content>
    <mat-card-actions>
      <a mat-button routerLink="/auth/register">Create account</a>
    </mat-card-actions>
  </mat-card>
</div>
`,
    );
    writeFileSync(join(loginDir, 'login.component.scss'), `.auth-container { display: flex; justify-content: center; align-items: center; min-height: 100vh; padding: 1rem; }
.auth-card { width: 100%; max-width: 400px; }
.full-width { width: 100%; display: block; margin-bottom: 0.5rem; }
.error { color: #f44336; font-size: 0.875rem; }`);

    const regDir = join(dir, 'register');
    mkdirSync(regDir, { recursive: true });
    writeFileSync(
      join(regDir, 'register.component.ts'),
      `import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { passwordMatchValidator, strongPasswordValidator } from '../../../shared/validators/custom.validators';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './register.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class RegisterComponent {
  private readonly fb = inject(FormBuilder);

  readonly form = this.fb.nonNullable.group(
    {
      username: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, strongPasswordValidator]],
      confirmPassword: ['', Validators.required],
    },
    { validators: passwordMatchValidator },
  );
}
`,
    );
    writeFileSync(
      join(regDir, 'register.component.html'),
      `<mat-card class="auth-card">
  <mat-card-title>Register</mat-card-title>
  <form [formGroup]="form">
    <mat-form-field appearance="outline" class="full-width"><mat-label>Username</mat-label><input matInput formControlName="username" /></mat-form-field>
    <mat-form-field appearance="outline" class="full-width"><mat-label>Email</mat-label><input matInput formControlName="email" /></mat-form-field>
    <mat-form-field appearance="outline" class="full-width"><mat-label>Password</mat-label><input matInput type="password" formControlName="password" /></mat-form-field>
    <mat-form-field appearance="outline" class="full-width"><mat-label>Confirm</mat-label><input matInput type="password" formControlName="confirmPassword" /></mat-form-field>
    @if (form.errors?.['passwordMismatch']) { <p class="error">Passwords do not match</p> }
    <button mat-flat-button color="primary" type="button" [disabled]="form.invalid">Register</button>
    <a mat-button routerLink="/auth/login">Back to login</a>
  </form>
</mat-card>`,
    );
  }
}

console.log('Scaffolded', features.length, 'feature modules');
