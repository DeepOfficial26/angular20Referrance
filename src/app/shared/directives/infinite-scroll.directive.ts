/**
 * infinite-scroll.directive.ts — Lazy Load on Scroll
 *
 * Purpose:
 * Emits event when user scrolls near container bottom — loads next page.
 *
 * Enterprise use case:
 * Infinite feed (audit logs, notifications) without pagination buttons.
 *
 * RxJS alternative:
 * fromEvent(scroll).pipe(throttleTime(200), filter(nearBottom))
 *
 * Performance:
 * throttleTime prevents scroll event flood (100+ events/sec).
 */
import { Directive, ElementRef, HostListener, inject, output, input } from '@angular/core';

@Directive({ selector: '[appInfiniteScroll]', standalone: true })
export class InfiniteScrollDirective {
  private readonly el = inject(ElementRef<HTMLElement>);

  readonly threshold = input(200, { alias: 'appInfiniteScrollThreshold' });
  readonly scrolled = output<void>();

  @HostListener('scroll')
  onScroll(): void {
    const element = this.el.nativeElement;
    const nearBottom =
      element.scrollHeight - element.scrollTop - element.clientHeight < this.threshold();
    if (nearBottom) {
      this.scrolled.emit();
    }
  }
}
