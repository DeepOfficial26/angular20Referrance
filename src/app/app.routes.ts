import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth.guard';
import { roleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  {
    path: 'auth',
    loadChildren: () => import('./features/auth/auth.routes').then((m) => m.AUTH_ROUTES),
  },
  {
    path: '',
    loadComponent: () =>
      import('./shared/layouts/main-layout/main-layout.component').then((m) => m.MainLayoutComponent),
    canActivate: [authGuard],
    children: [
      {
        path: 'dashboard',
        loadChildren: () => import('./features/dashboard/dashboard.routes').then((m) => m.DASHBOARD_ROUTES),
        data: { title: 'Dashboard', animation: 'DashboardPage' },
      },
      {
        path: 'employees',
        loadChildren: () => import('./features/employee/employee.routes').then((m) => m.EMPLOYEE_ROUTES),
        data: { title: 'Employees' },
      },
      {
        path: 'departments',
        loadChildren: () => import('./features/department/department.routes').then((m) => m.DEPARTMENT_ROUTES),
      },
      {
        path: 'projects',
        loadChildren: () => import('./features/project/project.routes').then((m) => m.PROJECT_ROUTES),
      },
      {
        path: 'tasks',
        loadChildren: () => import('./features/task/task.routes').then((m) => m.TASK_ROUTES),
      },
      {
        path: 'attendance',
        loadChildren: () => import('./features/attendance/attendance.routes').then((m) => m.ATTENDANCE_ROUTES),
      },
      {
        path: 'reports',
        loadChildren: () => import('./features/reports/reports.routes').then((m) => m.REPORTS_ROUTES),
      },
      {
        path: 'notifications',
        loadChildren: () =>
          import('./features/notifications/notifications.routes').then((m) => m.NOTIFICATIONS_ROUTES),
      },
      {
        path: 'settings',
        loadChildren: () => import('./features/settings/settings.routes').then((m) => m.SETTINGS_ROUTES),
      },
      {
        path: 'audit-logs',
        loadChildren: () => import('./features/audit-logs/audit-logs.routes').then((m) => m.AUDITLOGS_ROUTES),
        canActivate: [roleGuard(['Admin'])],
      },
      {
        path: 'workflow',
        loadChildren: () => import('./features/workflow/workflow.routes').then((m) => m.WORKFLOW_ROUTES),
        canActivate: [roleGuard(['Admin', 'HR'])],
      },
      {
        path: 'analytics',
        loadChildren: () => import('./features/analytics/analytics.routes').then((m) => m.ANALYTICS_ROUTES),
        canActivate: [roleGuard(['Admin', 'Manager'])],
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
