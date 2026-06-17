import { inject, Injectable } from '@angular/core';
import { Actions, createEffect, ofType } from '@ngrx/effects';
import { catchError, map, switchMap, of } from 'rxjs';
import { EmployeeActions } from './employee.actions';
import { ApiService } from '../../services/api.service';
import { Employee } from '../../models/employee.model';
import { API_ENDPOINTS } from '../../constants/api.constants';

@Injectable()
export class EmployeeEffects {
  private readonly actions$ = inject(Actions);
  private readonly api = inject(ApiService);

  loadEmployees$ = createEffect(() =>
    this.actions$.pipe(
      ofType(EmployeeActions.loadEmployees),
      switchMap(() =>
        this.api.get<Employee[]>(API_ENDPOINTS.employees).pipe(
          map((employees) => EmployeeActions.loadEmployeesSuccess({ employees })),
          catchError((error) =>
            of(EmployeeActions.loadEmployeesFailure({ error: error.message ?? 'Failed to load' })),
          ),
        ),
      ),
    ),
  );
}
