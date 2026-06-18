/**
 * data-table.component.ts — Enterprise Reusable Data Table
 *
 * Purpose:
 * Single table component used by ALL feature modules (Employee, Department, etc.).
 *
 * Features:
 * - Sorting (client-side via sort pipe)
 * - Search/filter (parent passes filtered data)
 * - Pagination (client-side slice)
 * - Selection model (bulk actions)
 * - Dynamic columns
 * - Export trigger
 *
 * Enterprise use case:
 * HRMS employee list, CRM contact list, ERP inventory — same component.
 *
 * Benefits:
 * - Zero duplicate table code across 10+ features
 * - OnPush + trackBy for 1000+ rows
 *
 * Drawbacks:
 * - Server-side pagination requires parent to pass paginated data
 *
 * Alternative:
 * AG Grid for Excel-like enterprise grids (heavier bundle).
 *
 * Performance:
 * trackBy on @for prevents DOM re-creation on data refresh.
 */
import {
  Component,
  ChangeDetectionStrategy,
  input,
  output,
  computed,
  signal,
} from '@angular/core';
import { MatTableModule } from '@angular/material/table';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSortModule, Sort } from '@angular/material/sort';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { SelectionModel } from '@angular/cdk/collections';
import { sortBy } from '../../../core/utils/array.utils';

export interface DataTableColumn<T> {
  key: string;
  label: string;
  sortable?: boolean;
  cell?: (row: T) => string;
}

@Component({
  selector: 'app-data-table',
  standalone: true,
  imports: [
    MatTableModule,
    MatCheckboxModule,
    MatSortModule,
    MatPaginatorModule,
    MatButtonModule,
    MatIconModule,
  ],
  templateUrl: './data-table.component.html',
  styleUrl: './data-table.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataTableComponent<T extends { id: string }> {
  readonly columns = input.required<DataTableColumn<T>[]>();
  readonly data = input.required<T[]>();
  readonly pageSize = input(25);
  readonly showSelection = input(true);
  readonly showActions = input(true);

  readonly rowClick = output<T>();
  readonly edit = output<T>();
  readonly delete = output<T>();
  readonly bulkDelete = output<T[]>();
  readonly export = output<T[]>();
  readonly pageChange = output<PageEvent>();

  readonly selection = new SelectionModel<T>(true, []);
  readonly currentPage = signal(0);
  readonly sortState = signal<Sort>({ active: '', direction: '' });

  readonly displayedColumns = computed(() => {
    const cols = this.columns().map((c) => c.key);
    const result: string[] = [];
    if (this.showSelection()) result.push('select');
    result.push(...cols);
    if (this.showActions()) result.push('actions');
    return result;
  });

  readonly sortedData = computed(() => {
    const items = this.data();
    const sort = this.sortState();
    if (!sort.active || !sort.direction) return items;
    return sortBy(items, sort.active as keyof T, sort.direction as 'asc' | 'desc');
  });

  readonly paginatedData = computed(() => {
    const start = this.currentPage() * this.pageSize();
    return this.sortedData().slice(start, start + this.pageSize());
  });

  readonly totalCount = computed(() => this.data().length);

  isAllSelected(): boolean {
    const numSelected = this.selection.selected.length;
    const numRows = this.paginatedData().length;
    return numSelected === numRows && numRows > 0;
  }

  toggleAllRows(): void {
    if (this.isAllSelected()) {
      this.selection.clear();
    } else {
      this.selection.select(...this.paginatedData());
    }
  }

  onSort(sort: Sort): void {
    this.sortState.set(sort);
  }

  onPage(event: PageEvent): void {
    this.currentPage.set(event.pageIndex);
    this.pageChange.emit(event);
  }

  getCellValue(row: T, column: DataTableColumn<T>): string {
    if (column.cell) return column.cell(row);
    return String((row as Record<string, unknown>)[column.key] ?? '');
  }

  trackById(_index: number, row: T): string {
    return row.id;
  }
}
