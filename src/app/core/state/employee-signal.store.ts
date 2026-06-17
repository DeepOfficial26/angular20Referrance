import { Injectable, computed, inject, signal, linkedSignal, resource } from '@angular/core';
import { firstValueFrom } from 'rxjs';
import { Employee } from '../models/employee.model';
import { ApiService } from '../services/api.service';
import { API_ENDPOINTS } from '../constants/api.constants';

@Injectable({ providedIn: 'root' })
export class EmployeeSignalStore {
  private readonly api = inject(ApiService);

  readonly searchTerm = signal('');
  readonly page = signal(1);
  readonly pageSize = signal(25);

  readonly employeesResource = resource({
    loader: () => firstValueFrom(this.api.get<Employee[]>(API_ENDPOINTS.employees)),
  });

  readonly employees = linkedSignal(() => this.employeesResource.value() ?? []);

  readonly filteredEmployees = computed(() => {
    const term = this.searchTerm().toLowerCase();
    const list = this.employees();
    if (!term) return list;
    return list.filter(
      (e) =>
        e.firstName.toLowerCase().includes(term) ||
        e.lastName.toLowerCase().includes(term) ||
        e.email.toLowerCase().includes(term),
    );
  });

  readonly totalCount = computed(() => this.filteredEmployees().length);

  readonly paginatedEmployees = computed(() => {
    const start = (this.page() - 1) * this.pageSize();
    return this.filteredEmployees().slice(start, start + this.pageSize());
  });

  reload(): void {
    this.employeesResource.reload();
  }

  setSearch(term: string): void {
    this.searchTerm.set(term);
    this.page.set(1);
  }
}
