import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-hover-border-gradient',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div 
      [class]="'relative group rounded-lg p-[1px] bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 hover:shadow-lg hover:shadow-blue-500/50 transition-all duration-300 ' + containerClassName">
      <div [class]="'relative bg-[#1a1a1a] rounded-lg ' + className">
        <ng-content></ng-content>
      </div>
    </div>
  `,
  styles: []
})
export class HoverBorderGradientComponent {
  @Input() className: string = '';
  @Input() containerClassName: string = '';
}
