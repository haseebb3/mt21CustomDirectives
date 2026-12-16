import { DOCUMENT } from '@angular/common';
import {
  Directive,
  ElementRef,
  HostListener,
  Inject,
  Input,
  OnChanges,
  OnDestroy,
  Renderer2,
  SimpleChanges
} from '@angular/core';

type TooltipPosition = 'top' | 'right' | 'bottom' | 'left';

let nextTooltipId = 0;

@Directive({
  selector: '[appTooltip]'
})
export class TooltipDirective implements OnChanges, OnDestroy {
  @Input('appTooltip') text = '';
  @Input() appTooltipPosition: TooltipPosition = 'top';
  @Input() appTooltipDelay = 150;

  private tooltip: HTMLElement | null = null;
  private showTimer: ReturnType<typeof setTimeout> | null = null;
  private hovering = false;
  private focused = false;
  private describedBy = '';
  private readonly tooltipId = `app-tooltip-${nextTooltipId++}`;

  constructor(
    private elementRef: ElementRef<HTMLElement>,
    private renderer: Renderer2,
    @Inject(DOCUMENT) private document: Document
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.tooltip) {
      if (!this.text.trim()) {
        this.hide();
        return;
      }

      this.renderer.setProperty(this.tooltip, 'textContent', this.text);
      this.positionTooltip();
    } else if (this.hovering || this.focused) {
      this.scheduleShow();
    }

    if (changes['appTooltipPosition'] && this.tooltip) {
      this.positionTooltip();
    }
  }

  @HostListener('mouseenter')
  onMouseEnter(): void {
    this.hovering = true;
    this.scheduleShow();
  }

  @HostListener('mouseleave')
  onMouseLeave(): void {
    this.hovering = false;
    this.hideIfInactive();
  }

  @HostListener('focusin')
  onFocusIn(): void {
    this.focused = true;
    this.scheduleShow();
  }

  @HostListener('focusout', ['$event'])
  onFocusOut(event: FocusEvent): void {
    const nextTarget = event.relatedTarget as Node | null;
    if (nextTarget && this.elementRef.nativeElement.contains(nextTarget)) {
      return;
    }

    this.focused = false;
    this.hideIfInactive();
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.hovering = false;
    this.focused = false;
    this.cancelShow();
    this.hide();
  }

  @HostListener('window:resize')
  @HostListener('window:scroll')
  onViewportChange(): void {
    if (this.tooltip) {
      this.positionTooltip();
    }
  }

  ngOnDestroy(): void {
    this.cancelShow();
    this.hide();
  }

  private scheduleShow(): void {
    this.cancelShow();

    if (!this.text.trim()) {
      return;
    }

    this.showTimer = setTimeout(() => {
      this.showTimer = null;
      if (this.hovering || this.focused) {
        this.show();
      }
    }, Math.max(0, this.appTooltipDelay));
  }

  private cancelShow(): void {
    if (this.showTimer !== null) {
      clearTimeout(this.showTimer);
      this.showTimer = null;
    }
  }

  private hideIfInactive(): void {
    if (!this.hovering && !this.focused) {
      this.cancelShow();
      this.hide();
    }
  }

  private show(): void {
    if (this.tooltip) {
      return;
    }

    const tooltip = this.renderer.createElement('span') as HTMLElement;
    this.renderer.addClass(tooltip, 'app-tooltip');
    this.renderer.setAttribute(tooltip, 'id', this.tooltipId);
    this.renderer.setAttribute(tooltip, 'role', 'tooltip');
    this.renderer.setProperty(tooltip, 'textContent', this.text);
    this.renderer.appendChild(this.document.body, tooltip);
    this.tooltip = tooltip;

    const host = this.elementRef.nativeElement;
    this.describedBy = host.getAttribute('aria-describedby') || '';
    const ids = this.describedBy.split(/\s+/).filter(Boolean);
    if (ids.indexOf(this.tooltipId) === -1) {
      ids.push(this.tooltipId);
    }
    this.renderer.setAttribute(host, 'aria-describedby', ids.join(' '));
    this.positionTooltip();
  }

  private hide(): void {
    if (!this.tooltip) {
      return;
    }

    this.renderer.removeChild(this.document.body, this.tooltip);
    this.tooltip = null;

    const host = this.elementRef.nativeElement;
    const remainingIds = this.describedBy.split(/\s+/)
      .filter(id => id && id !== this.tooltipId);
    if (remainingIds.length) {
      this.renderer.setAttribute(host, 'aria-describedby', remainingIds.join(' '));
    } else {
      this.renderer.removeAttribute(host, 'aria-describedby');
    }
    this.describedBy = '';
  }

  private positionTooltip(): void {
    if (!this.tooltip) {
      return;
    }

    const hostRect = this.elementRef.nativeElement.getBoundingClientRect();
    const tooltipRect = this.tooltip.getBoundingClientRect();
    const gap = 8;
    const viewportWidth = this.document.documentElement.clientWidth;
    const viewportHeight = this.document.documentElement.clientHeight;
    let position = this.appTooltipPosition;
    let top = hostRect.top + (hostRect.height - tooltipRect.height) / 2;
    let left = hostRect.left + (hostRect.width - tooltipRect.width) / 2;

    if (position === 'top' && hostRect.top < tooltipRect.height + gap) {
      position = 'bottom';
    } else if (position === 'bottom' && hostRect.bottom + tooltipRect.height + gap > viewportHeight) {
      position = 'top';
    } else if (position === 'left' && hostRect.left < tooltipRect.width + gap) {
      position = 'right';
    } else if (position === 'right' && hostRect.right + tooltipRect.width + gap > viewportWidth) {
      position = 'left';
    }

    if (position === 'top') {
      top = hostRect.top - tooltipRect.height - gap;
    } else if (position === 'bottom') {
      top = hostRect.bottom + gap;
    } else if (position === 'left') {
      left = hostRect.left - tooltipRect.width - gap;
    } else {
      left = hostRect.right + gap;
    }

    const maxLeft = Math.max(gap, viewportWidth - tooltipRect.width - gap);
    const maxTop = Math.max(gap, viewportHeight - tooltipRect.height - gap);
    this.renderer.setStyle(this.tooltip, 'left', `${Math.min(Math.max(gap, left), maxLeft)}px`);
    this.renderer.setStyle(this.tooltip, 'top', `${Math.min(Math.max(gap, top), maxTop)}px`);
  }
}
