import { Directive, Input, TemplateRef, ViewContainerRef, inject } from '@angular/core';
import { defaultAppConfig } from '../../core/config/app.config';

@Directive({ selector: '[appFeatureFlag]', standalone: true })
export class FeatureFlagDirective {
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);

  @Input() set appFeatureFlag(flag: string) {
    this.viewContainer.clear();
    if (defaultAppConfig.featureFlags[flag]) {
      this.viewContainer.createEmbeddedView(this.templateRef);
    }
  }
}
