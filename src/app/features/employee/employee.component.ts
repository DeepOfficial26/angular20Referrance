import { Component, ChangeDetectionStrategy, inject } from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { Store } from '@ngrx/store';
import { EmployeeActions } from '../../core/state/ngrx/employee.actions';
import { EmployeeSignalStore } from '../../core/state/employee-signal.store';
import { TruncatePipe } from '../../shared/pipes/utility.pipes';
import { HighlightDirective } from '../../shared/directives/highlight.directive';
import { Employee } from '../../core/models/employee.model';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    TruncatePipe,
    HighlightDirective,
  ],
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmployeeComponent {
  private readonly store = inject(Store);
  readonly employeeStore = inject(EmployeeSignalStore);

  readonly displayedColumns = ['employeeCode', 'name', 'email', 'designation', 'status'];

  constructor() {
    this.store.dispatch(EmployeeActions.loadEmployees());
    this.employeeStore.employeesResource.reload();
  }

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.employeeStore.setSearch(value);
  }

  trackByEmployeeId(_index: number, employee: Employee): string {
    return employee.id;
  }
}
