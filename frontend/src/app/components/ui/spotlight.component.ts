import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-spotlight',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="spotlight-container">
      <div 
        class="spotlight"
        [style.background]="'radial-gradient(circle at center, ' + color + ' 0%, transparent 70%)'">
      </div>
    </div>
  `,
  styles: [`
    .spotlight-container {
      position: absolute;
      inset: 0;
      overflow: hidden;
      pointer-events: none;
    }

    .spotlight {
      position: absolute;
      width: 100%;
      height: 100%;
      opacity: 0.3;
      animation: spotlight-pulse 4s ease-in-out infinite;
    }

    @keyframes spotlight-pulse {
      0%, 100% {
        opacity: 0.2;
        transform: scale(1);
      }
      50% {
        opacity: 0.4;
        transform: scale(1.1);
      }
    }
  `]
})
export class SpotlightComponent {
  @Input() color: string = 'rgba(59, 130, 246, 0.3)';
}
