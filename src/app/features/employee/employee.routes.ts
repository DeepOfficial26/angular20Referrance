import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const EMPLOYEE_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./employee.component').then((m) => m.EmployeeComponent),
    canActivate: [authGuard],
  },
];
