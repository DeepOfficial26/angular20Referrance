import { createReducer, on } from '@ngrx/store';
import { EntityAdapter, createEntityAdapter, EntityState } from '@ngrx/entity';
import { Employee } from '../../models/employee.model';
import { EmployeeActions } from './employee.actions';

export interface EmployeeEntityState extends EntityState<Employee> {
  selectedId: string | null;
  loading: boolean;
  error: string | null;
}

export const employeeAdapter: EntityAdapter<Employee> = createEntityAdapter<Employee>();

export const initialEmployeeState: EmployeeEntityState = employeeAdapter.getInitialState({
  selectedId: null,
  loading: false,
  error: null,
});

export const employeeFeatureKey = 'employees';

export const employeeReducer = createReducer(
  initialEmployeeState,
  on(EmployeeActions.loadEmployees, (state) => ({ ...state, loading: true, error: null })),
  on(EmployeeActions.loadEmployeesSuccess, (state, { employees }) =>
    employeeAdapter.setAll(employees, { ...state, loading: false }),
  ),
  on(EmployeeActions.loadEmployeesFailure, (state, { error }) => ({
    ...state,
    loading: false,
    error,
  })),
  on(EmployeeActions.selectEmployee, (state, { id }) => ({ ...state, selectedId: id })),
  on(EmployeeActions.clearSelection, (state) => ({ ...state, selectedId: null })),
);

export const employeeSelectors = employeeAdapter.getSelectors();
