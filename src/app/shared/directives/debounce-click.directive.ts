import { Directive, HostListener, input, output } from '@angular/core';

@Directive({ selector: '[appDebounceClick]', standalone: true })
export class DebounceClickDirective {
  readonly debounceTime = input(300, { alias: 'appDebounceClick' });
  readonly debouncedClick = output<MouseEvent>();

  private timeoutId: ReturnType<typeof setTimeout> | null = null;

  @HostListener('click', ['$event'])
  onClick(event: MouseEvent): void {
    event.preventDefault();
    event.stopPropagation();
    if (this.timeoutId) clearTimeout(this.timeoutId);
    this.timeoutId = setTimeout(() => this.debouncedClick.emit(event), this.debounceTime());
  }
}
