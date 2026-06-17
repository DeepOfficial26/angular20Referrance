import { Directive, ElementRef, HostListener, Input, inject, Renderer2 } from '@angular/core';

@Directive({ selector: '[appTooltip]', standalone: true })
export class TooltipDirective {
  private readonly el = inject(ElementRef);
  private readonly renderer = inject(Renderer2);
  private tooltipEl: HTMLElement | null = null;

  @Input('appTooltip') text = '';

  @HostListener('mouseenter')
  show(): void {
    if (!this.text) return;
    this.tooltipEl = this.renderer.createElement('span');
    this.renderer.addClass(this.tooltipEl, 'ewmp-tooltip');
    this.renderer.appendChild(this.tooltipEl, this.renderer.createText(this.text));
    this.renderer.appendChild(document.body, this.tooltipEl);
    const rect = this.el.nativeElement.getBoundingClientRect();
    this.renderer.setStyle(this.tooltipEl, 'position', 'fixed');
    this.renderer.setStyle(this.tooltipEl, 'top', `${rect.bottom + 4}px`);
    this.renderer.setStyle(this.tooltipEl, 'left', `${rect.left}px`);
  }

  @HostListener('mouseleave')
  hide(): void {
    if (this.tooltipEl) {
      this.renderer.removeChild(document.body, this.tooltipEl);
      this.tooltipEl = null;
    }
  }
}
