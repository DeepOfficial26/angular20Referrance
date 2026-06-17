import { createActionGroup, emptyProps, props } from '@ngrx/store';
import { Employee } from '../../models/employee.model';

export const EmployeeActions = createActionGroup({
  source: 'Employee',
  events: {
    'Load Employees': emptyProps(),
    'Load Employees Success': props<{ employees: Employee[] }>(),
    'Load Employees Failure': props<{ error: string }>(),
    'Select Employee': props<{ id: string }>(),
    'Clear Selection': emptyProps(),
  },
});
