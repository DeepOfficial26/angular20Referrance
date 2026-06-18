/**
 * employee.component.ts — Employee Module (Full CRUD Reference)
 *
 * Purpose:
 * Reference implementation for ALL enterprise CRUD patterns.
 * Other features (Department, Project) should copy this structure.
 *
 * Patterns demonstrated:
 * - Signals: employees, loading, searchTerm, error
 * - RxJS: debounceTime, distinctUntilChanged, switchMap, catchError, finalize
 * - Shared: DataTable, EmptyState, ConfirmationDialog, NotificationService
 * - Core: EmployeeService (CrudService), PermissionService
 *
 * CRUD operations:
 * Create | Read | Update | Delete | Search | Sort | Pagination | Export | Bulk Delete
 *
 * State management:
 * Signal store (local) — alternative documented in core/state/README pattern.
 */
import {
  Component,
  ChangeDetectionStrategy,
  inject,
  signal,
  computed,
  DestroyRef,
  OnInit,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import {
  debounceTime,
  distinctUntilChanged,
  switchMap,
  tap,
  catchError,
  of,
  finalize,
} from 'rxjs';
import { EmployeeService } from './services/employee.service';
import { Employee } from '../../core/models/employee.model';
import { NotificationService } from '../../core/services/notification.service';
import { DialogService } from '../../shared/dialogs/dialog.service';
import { DataTableComponent, DataTableColumn } from '../../shared/tables/data-table/data-table.component';
import { EmptyStateComponent } from '../../shared/components/empty-state/empty-state.component';
import {
  EmployeeFormDialogComponent,
  EmployeeFormDialogData,
} from './components/employee-form-dialog/employee-form-dialog.component';
import { PermissionService } from '../../core/auth/permission.service';
import { HasPermissionDirective } from '../../shared/directives/has-permission.directive';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    DataTableComponent,
    EmptyStateComponent,
    HasPermissionDirective,
  ],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeComponent implements OnInit {
  private readonly employeeService = inject(EmployeeService);
  private readonly notification = inject(NotificationService);
  private readonly dialog = inject(DialogService);
  private readonly destroyRef = inject(DestroyRef);
  readonly permissions = inject(PermissionService);

  /** Writable signal — source of truth for table data. */
  readonly employees = signal<Employee[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly searchControl = new FormControl('', { nonNullable: true });

  /** Derived — true when list empty and not loading. */
  readonly isEmpty = computed(() => !this.loading() && this.employees().length === 0);

  readonly columns: DataTableColumn<Employee>[] = [
    { key: 'employeeCode', label: 'Code', sortable: true },
    {
      key: 'firstName',
      label: 'Name',
      sortable: true,
      cell: (e) => `${e.firstName} ${e.lastName}`,
    },
    { key: 'email', label: 'Email', sortable: true },
    { key: 'designation', label: 'Designation', sortable: true },
    { key: 'status', label: 'Status', sortable: true },
  ];

  ngOnInit(): void {
    this.loadEmployees();
    this.setupSearch();
  }

  /** RxJS: debounceTime + distinctUntilChanged + switchMap — enterprise search pattern. */
  private setupSearch(): void {
    this.searchControl.valueChanges
      .pipe(
        debounceTime(300),
        distinctUntilChanged(),
        tap(() => this.loading.set(true)),
        switchMap((term) =>
          this.employeeService.search(term).pipe(
            catchError((err) => {
              this.error.set(err.message ?? 'Search failed');
              this.notification.error('Failed to search employees');
              return of([] as Employee[]);
            }),
          ),
        ),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((data) => {
        this.employees.set(data);
        this.loading.set(false);
      });
  }

  loadEmployees(): void {
    this.loading.set(true);
    this.error.set(null);
    this.employeeService
      .getAll()
      .pipe(
        catchError((err) => {
          this.error.set(err.message ?? 'Load failed');
          this.notification.error('Failed to load employees');
          return of([] as Employee[]);
        }),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe((data) => this.employees.set(data));
  }

  async openCreateDialog(): Promise<void> {
    const result = await this.dialog.open<EmployeeFormDialogComponent, Partial<Employee> | null>(
      EmployeeFormDialogComponent,
      { data: { mode: 'create' } as EmployeeFormDialogData, width: '560px' },
    );
    if (!result) return;

    this.loading.set(true);
    this.employeeService
      .create({
        ...result,
        employeeCode: `EMP-${String(Date.now()).slice(-5)}`,
        salary: 50000,
        joinDate: new Date().toISOString().split('T')[0],
        managerId: null,
        country: 'India',
      } as Partial<Employee>)
      .pipe(
        tap((created) => {
          this.employees.update((list) => [created, ...list]);
          this.notification.success('Employee created successfully');
        }),
        catchError(() => {
          this.notification.error('Failed to create employee');
          return of(null);
        }),
        finalize(() => this.loading.set(false)),
        takeUntilDestroyed(this.destroyRef),
      )
      .subscribe();
  }

  async openEditDialog(employee: Employee): Promise<void> {
    const result = await this.dialog.open<EmployeeFormDialogComponent, Partial<Employee> | null>(
      EmployeeFormDialogComponent,
      { data: { mode: 'edit', employee } as EmployeeFormDialogData, width: '560px' },
    );
    if (!result) return;

    const previous = [...this.employees()];
    this.employees.update((list) =>
      list.map((e) => (e.id === employee.id ? { ...e, ...result } : e)),
    );

    this.employeeService.update(employee.id, result).pipe(
      tap(() => this.notification.success('Employee updated')),
      catchError(() => {
        this.employees.set(previous);
        this.notification.error('Update failed — reverted');
        return of(null);
      }),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe();
  }

  async deleteEmployee(employee: Employee): Promise<void> {
    const confirmed = await this.dialog.confirm({
      title: 'Delete Employee',
      message: `Delete ${employee.firstName} ${employee.lastName}? This cannot be undone.`,
      confirmText: 'Delete',
      destructive: true,
    });
    if (!confirmed) return;

    const previous = [...this.employees()];
    this.employees.update((list) => list.filter((e) => e.id !== employee.id));

    this.employeeService.delete(employee.id).pipe(
      tap(() => this.notification.success('Employee deleted')),
      catchError(() => {
        this.employees.set(previous);
        this.notification.error('Delete failed — restored');
        return of(null);
      }),
      takeUntilDestroyed(this.destroyRef),
    ).subscribe();
  }

  async bulkDelete(selected: Employee[]): Promise<void> {
    const confirmed = await this.dialog.confirm({
      title: 'Bulk Delete',
      message: `Delete ${selected.length} employees?`,
      destructive: true,
    });
    if (!confirmed) return;

    const ids = new Set(selected.map((e) => e.id));
    const previous = [...this.employees()];
    this.employees.update((list) => list.filter((e) => !ids.has(e.id)));

    Promise.all(selected.map((e) => this.employeeService.delete(e.id).toPromise())).then(
      () => this.notification.success(`${selected.length} employees deleted`),
      () => {
        this.employees.set(previous);
        this.notification.error('Bulk delete partially failed');
      },
    );
  }

  exportSelected(selected: Employee[]): void {
    const csv = this.employeeService.exportCsv(selected.length ? selected : this.employees());
    const blob = new Blob([csv], { type: 'text/csv' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'employees.csv';
    a.click();
    URL.revokeObjectURL(url);
    this.notification.success('Export downloaded');
  }
}
