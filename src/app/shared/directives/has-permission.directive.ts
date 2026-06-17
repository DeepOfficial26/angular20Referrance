import { Directive, Input, TemplateRef, ViewContainerRef, inject, effect, signal } from '@angular/core';
import { AuthStateService } from '../../core/state/auth-state.service';

@Directive({ selector: '[appHasPermission]', standalone: true })
export class HasPermissionDirective {
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly authState = inject(AuthStateService);
  private readonly permissions = signal<string[]>([]);

  @Input() set appHasPermission(value: string | string[]) {
    this.permissions.set(Array.isArray(value) ? value : [value]);
  }

  constructor() {
    effect(() => {
      const required = this.permissions();
      this.viewContainer.clear();
      if (required.length && required.every((p) => this.authState.hasPermission(p))) {
        this.viewContainer.createEmbeddedView(this.templateRef);
      }
    });
  }
}
