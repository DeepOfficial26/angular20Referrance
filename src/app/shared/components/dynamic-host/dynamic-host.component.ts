import {
  Component,
  ChangeDetectionStrategy,
  ViewContainerRef,
  ComponentRef,
  Type,
  inject,
  input,
  output,
} from '@angular/core';

@Component({
  selector: 'app-dynamic-host',
  standalone: true,
  template: `<ng-container #host></ng-container>`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DynamicHostComponent {
  private readonly vcr = inject(ViewContainerRef);
  private componentRef: ComponentRef<unknown> | null = null;

  readonly component = input<Type<unknown> | null>(null);
  readonly inputs = input<Record<string, unknown>>({});

  readonly componentCreated = output<ComponentRef<unknown>>();

  ngOnChanges(): void {
    this.loadComponent();
  }

  loadComponent(): void {
    this.vcr.clear();
    const comp = this.component();
    if (!comp) return;

    this.componentRef = this.vcr.createComponent(comp);
    const inputs = this.inputs();
    Object.entries(inputs).forEach(([key, value]) => {
      this.componentRef!.setInput(key, value);
    });
    this.componentCreated.emit(this.componentRef);
  }
}
