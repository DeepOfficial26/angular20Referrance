/**
 * notification.service.ts — User Feedback (Toast / Snackbar)
 *
 * Purpose:
 * Centralized success/error/info messages via Angular Material Snackbar.
 *
 * Enterprise use case:
 * Confirm "Employee saved", warn "Session expiring", error "Save failed".
 *
 * Benefits:
 * - Consistent UX across all CRUD operations
 * - Accessible announcements (ARIA live region via MatSnackBar)
 *
 * Alternative:
 * Custom toast component with CDK Overlay for branded styling.
 */
import { Injectable, inject } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

export type NotificationType = 'success' | 'error' | 'info' | 'warning';

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private readonly snackBar = inject(MatSnackBar);

  success(message: string, duration = 3000): void {
    this.show(message, 'success', duration);
  }

  error(message: string, duration = 5000): void {
    this.show(message, 'error', duration);
  }

  info(message: string, duration = 3000): void {
    this.show(message, 'info', duration);
  }

  warning(message: string, duration = 4000): void {
    this.show(message, 'warning', duration);
  }

  private show(message: string, type: NotificationType, duration: number): void {
    this.snackBar.open(message, 'Dismiss', {
      duration,
      panelClass: [`snackbar-${type}`],
      horizontalPosition: 'end',
      verticalPosition: 'top',
    });
  }
}
