import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const AUDITLOGS_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./audit-logs.component').then((m) => m.AuditLogsComponent),
    canActivate: [authGuard],
  },
];
