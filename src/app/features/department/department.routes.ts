import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const DEPARTMENT_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./department.component').then((m) => m.DepartmentComponent),
    canActivate: [authGuard],
  },
];
