import { Component, ChangeDetectionStrategy, signal } from '@angular/core';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [MatProgressSpinnerModule],
  template: `
    @if (visible()) {
      <div class="loader-overlay" role="status" aria-live="polite" aria-label="Loading">
        <mat-spinner diameter="48" />
        <span>{{ message() }}</span>
      </div>
    }
  `,
  styles: `
    .loader-overlay {
      position: fixed;
      inset: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      gap: 1rem;
      background: rgba(0, 0, 0, 0.4);
      z-index: 9999;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LoaderComponent {
  readonly visible = signal(false);
  readonly message = signal('Loading...');

  show(message = 'Loading...'): void {
    this.message.set(message);
    this.visible.set(true);
  }

  hide(): void {
    this.visible.set(false);
  }
}
