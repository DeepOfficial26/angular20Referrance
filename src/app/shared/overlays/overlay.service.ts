import { Injectable, inject, Type } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';

@Injectable({ providedIn: 'root' })
export class DynamicDialogService {
  private readonly dialog = inject(MatDialog);

  open<T, R = unknown>(component: Type<T>, config?: { data?: unknown; width?: string }): Promise<R | undefined> {
    const ref = this.dialog.open(component, {
      width: config?.width ?? '500px',
      data: config?.data,
      autoFocus: true,
      restoreFocus: true,
    });
    return ref.afterClosed().toPromise();
  }
}

@Injectable({ providedIn: 'root' })
export class OverlayService {
  openDrawer<T>(component: Type<T>, inputs?: Record<string, unknown>): void {
    // Demonstrates ViewContainerRef pattern — wired in layout
    void component;
    void inputs;
  }
}
