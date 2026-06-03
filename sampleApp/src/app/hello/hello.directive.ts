import { Directive , Input, ElementRef, Renderer2} from '@angular/core';

@Directive({
  selector: '[appHello]'
})
export class HelloDirective {
@Input() helloname!: string;
  constructor(private el: ElementRef, private render:Renderer2) {}
  ngOnInit() {
    this.render.setStyle(this.el.nativeElement, 'border', '2px solid black');
    this.render.setStyle(this.el.nativeElement, 'color', 'red');
  }

}
