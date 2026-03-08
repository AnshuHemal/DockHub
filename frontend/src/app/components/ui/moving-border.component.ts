import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-moving-border',
  standalone: true,
  imports: [CommonModule],
  template: `
    <button 
      [class]="'relative inline-flex h-12 overflow-hidden rounded-lg p-[1px] focus:outline-none ' + className"
      [type]="type">
      <span class="absolute inset-[-1000%] animate-[spin_3s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,#3b82f6_0%,#8b5cf6_50%,#3b82f6_100%)]"></span>
      <span class="inline-flex h-full w-full cursor-pointer items-center justify-center rounded-lg bg-[#1a1a1a] px-6 py-1 text-sm font-medium text-white backdrop-blur-3xl gap-2">
        <ng-content></ng-content>
      </span>
    </button>
  `,
  styles: [`
    @keyframes spin {
      0% {
        transform: rotate(0deg);
      }
      100% {
        transform: rotate(360deg);
      }
    }
  `]
})
export class MovingBorderComponent {
  @Input() className: string = '';
  @Input() type: 'button' | 'submit' | 'reset' = 'button';
}
