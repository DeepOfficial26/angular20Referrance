/**
 * dialog.service.ts — Opens Confirmation & Custom Dialogs
 *
 * Purpose:
 * Wrapper around MatDialog for typed, testable dialog operations.
 */
import { Injectable, inject, Type } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { firstValueFrom } from 'rxjs';
import {
  ConfirmationDialogComponent,
  ConfirmationDialogData,
} from './confirmation-dialog/confirmation-dialog.component';

@Injectable({ providedIn: 'root' })
export class DialogService {
  private readonly dialog = inject(MatDialog);

  async confirm(data: ConfirmationDialogData): Promise<boolean> {
    const ref = this.dialog.open(ConfirmationDialogComponent, {
      width: '420px',
      data,
      autoFocus: true,
      restoreFocus: true,
    });
    return (await firstValueFrom(ref.afterClosed())) ?? false;
  }

  open<T, R = unknown>(component: Type<T>, config?: { data?: unknown; width?: string }): Promise<R | undefined> {
    const ref = this.dialog.open(component, {
      width: config?.width ?? '600px',
      data: config?.data,
    });
    return firstValueFrom(ref.afterClosed());
  }
}
