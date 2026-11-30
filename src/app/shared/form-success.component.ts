import { afterNextRender, ChangeDetectionStrategy, Component, ElementRef, input, output, viewChild } from '@angular/core';

@Component({
  selector: 'du-form-success',
  standalone: true,
  templateUrl: './form-success.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FormSuccessComponent {
  readonly kind = input.required<'lead' | 'application'>();
  readonly restart = output<void>();
  private readonly heading = viewChild.required<ElementRef<HTMLHeadingElement>>('heading');
  private readonly panel = viewChild.required<ElementRef<HTMLElement>>('panel');

  constructor() {
    afterNextRender(() => {
      this.heading().nativeElement.focus({preventScroll: true});
      this.panel().nativeElement.scrollIntoView({
        block: 'start',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      });
    });
  }
}
