import { Directive, ElementRef, HostListener, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appPasswordToggle]'
})
export class PasswordToggleDirective implements OnInit {
  @Input('appPasswordToggle') target: HTMLInputElement | null = null;

  private visible = false;

  constructor(
    private elementRef: ElementRef<HTMLButtonElement>,
    private renderer: Renderer2
  ) { }

  ngOnInit(): void {
    if (!this.target) {
      throw new Error('appPasswordToggle requires a password input element.');
    }

    this.renderer.setAttribute(this.elementRef.nativeElement, 'aria-controls', this.target.id);
    this.updateButton();
  }

  @HostListener('click', ['$event'])
  toggle(event: Event): void {
    event.preventDefault();

    if (!this.target || this.target.disabled) {
      return;
    }

    this.visible = !this.visible;
    this.renderer.setAttribute(this.target, 'type', this.visible ? 'text' : 'password');
    this.updateButton();
  }

  private updateButton(): void {
    const button = this.elementRef.nativeElement;
    this.renderer.setAttribute(button, 'aria-pressed', String(this.visible));
    this.renderer.setAttribute(button, 'aria-label', this.visible ? 'Hide password' : 'Show password');
    this.renderer.setProperty(button, 'textContent', this.visible ? 'Hide' : 'Show');
  }
}
