/**
 * employee.service.ts — Employee Domain API Service
 *
 * Purpose:
 * All Employee CRUD operations. Extends generic CrudService.
 *
 * Enterprise Usage:
 * Used by Employee List, Employee Form, Dashboard stats, Reports export.
 *
 * RxJS patterns:
 * - switchMap: cancel stale search when user types fast
 * - debounceTime: applied in component before calling search
 * - catchError: inherited from CrudService
 *
 * Alternative:
 * NgRx Effects dispatch actions → this service (for complex undo/redo).
 *
 * Performance:
 * Parent component caches list in signal store; service stays stateless.
 */
import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { CrudService } from '../../../core/services/crud.service';
import { Employee } from '../../../core/models/employee.model';
import { API_ENDPOINTS } from '../../../core/constants/api.constants';
import { QueryParams } from '../../../core/models/base.model';

@Injectable({ providedIn: 'root' })
export class EmployeeService extends CrudService<Employee> {
  protected readonly endpoint = API_ENDPOINTS.employees;

  /** Client-side search simulation — filter after GET (mock API has no full-text search). */
  search(term: string, params?: QueryParams): Observable<Employee[]> {
    return this.getAll(params).pipe(
      map((employees) => {
        if (!term.trim()) return employees;
        const lower = term.toLowerCase();
        return employees.filter(
          (e) =>
            e.firstName.toLowerCase().includes(lower) ||
            e.lastName.toLowerCase().includes(lower) ||
            e.email.toLowerCase().includes(lower) ||
            e.employeeCode.toLowerCase().includes(lower),
        );
      }),
    );
  }

  exportCsv(employees: Employee[]): string {
    const headers = ['Code', 'First Name', 'Last Name', 'Email', 'Designation', 'Status'];
    const rows = employees.map((e) =>
      [e.employeeCode, e.firstName, e.lastName, e.email, e.designation, e.status].join(','),
    );
    return [headers.join(','), ...rows].join('\n');
  }
}
