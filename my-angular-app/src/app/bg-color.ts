import {
  Directive,
  ElementRef,
  Input,
  OnChanges,
  OnInit,
  Renderer2,
  SimpleChanges,
} from '@angular/core';

@Directive({
  selector: '[appBackgroundColor]',
  standalone: false,
})
export class BgColor implements OnInit, OnChanges {
  @Input('appBackgroundColor') selectedColor: string | undefined;
  private allowedColors = new Set<string>([
    'yellow',
    'lightblue',
    'green',
    'pink',
    'orange',
    'white',
    'black',
    'gray',
  ]);
  private readonly defaultColor = 'lightgray';
  private readonly invalidColor = 'red';
  constructor(private el: ElementRef, private renderer: Renderer2) {}

  ngOnInit(): void {
    this.applyBackgroundColor();
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['bgColor']) {
      this.applyBackgroundColor();
    }
  }

  private applyBackgroundColor() {
    let colorToApply = this.defaultColor;

    if (this.selectedColor) {
      if (this.allowedColors.has(this.selectedColor.toLowerCase())) {
        colorToApply = this.selectedColor;
      } else {
        colorToApply = this.invalidColor;
      }
    }

    this.renderer.setStyle(this.el.nativeElement, 'background-color', colorToApply);
  }
}
