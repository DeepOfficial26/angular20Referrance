import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const TASK_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./task.component').then((m) => m.TaskComponent),
    canActivate: [authGuard],
  },
];
