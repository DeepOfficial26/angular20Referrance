import { Directive, Input, TemplateRef, ViewContainerRef, inject, effect, signal } from '@angular/core';
import { AuthStateService } from '../../core/state/auth-state.service';
import { UserRole } from '../../core/enums/user-role.enum';

@Directive({ selector: '[appIfRole]', standalone: true })
export class IfRoleDirective {
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly authState = inject(AuthStateService);
  private readonly roles = signal<(UserRole | string)[]>([]);

  @Input() set appIfRole(value: UserRole | UserRole[] | string | string[]) {
    this.roles.set(Array.isArray(value) ? value : [value]);
  }

  constructor() {
    effect(() => {
      const allowed = this.roles();
      this.viewContainer.clear();
      if (allowed.length && this.authState.hasAnyRole(allowed)) {
        this.viewContainer.createEmbeddedView(this.templateRef);
      }
    });
  }
}
