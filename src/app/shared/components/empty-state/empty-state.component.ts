/**
 * empty-state.component.ts — No Data / No Results UI
 *
 * Purpose:
 * Consistent empty states for lists, search results, and new modules.
 *
 * Enterprise use case:
 * "No employees found" with CTA to create first record.
 */
import { Component, ChangeDetectionStrategy, input, output } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-empty-state',
  standalone: true,
  imports: [MatButtonModule, MatIconModule],
  template: `
    <div class="empty-state" role="status">
      <mat-icon class="empty-icon">{{ icon() }}</mat-icon>
      <h3>{{ title() }}</h3>
      <p>{{ message() }}</p>
      @if (actionLabel()) {
        <button mat-flat-button color="primary" (click)="action.emit()">
          {{ actionLabel() }}
        </button>
      }
    </div>
  `,
  styles: `
    .empty-state {
      text-align: center;
      padding: 3rem 1rem;
      color: var(--ewmp-text-secondary, #666);
    }
    .empty-icon {
      font-size: 64px;
      width: 64px;
      height: 64px;
      opacity: 0.4;
    }
    h3 { margin: 1rem 0 0.5rem; color: inherit; }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class EmptyStateComponent {
  readonly icon = input('inbox');
  readonly title = input('No data');
  readonly message = input('There is nothing to display yet.');
  readonly actionLabel = input<string | null>(null);
  readonly action = output<void>();
}
