import { Directive, ElementRef, HostListener, Renderer2 } from "@angular/core";


@Directive({
    selector: '[cssHighlighter]'
})

export class cssHighlighter {

    constructor(
        private elementRef: ElementRef,
        private renderer: Renderer2
    ) {

    }
    @HostListener('mouseover', ['$event'])
    onMouseOver(event: Event) {
        this.renderer.setStyle(this.elementRef.nativeElement, 'backgroundColor','aqua');
        this.renderer.setStyle(this.elementRef.nativeElement,'color', 'white')
    }

    @HostListener('mouseleave', [' $event'])
    onMouseLeave(event: Event) {
        this.renderer.removeStyle(this.elementRef.nativeElement,'backgroundColor');
        this.renderer.removeStyle(this.elementRef.nativeElement,'color')
    }
}