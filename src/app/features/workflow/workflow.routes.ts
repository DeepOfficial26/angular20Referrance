import { Routes } from '@angular/router';
import { authGuard } from '../../core/guards/auth.guard';

export const WORKFLOW_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./workflow.component').then((m) => m.WorkflowComponent),
    canActivate: [authGuard],
  },
];
