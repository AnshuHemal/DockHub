import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-background-beams',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="absolute inset-0 overflow-hidden pointer-events-none">
      <svg class="absolute w-full h-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="beam-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style="stop-color:rgb(59, 130, 246);stop-opacity:0.1" />
            <stop offset="100%" style="stop-color:rgb(147, 51, 234);stop-opacity:0" />
          </linearGradient>
        </defs>
        <g class="beam-group">
          <path 
            *ngFor="let beam of beams; let i = index"
            [attr.d]="beam.path"
            stroke="url(#beam-gradient)"
            stroke-width="2"
            fill="none"
            class="beam"
            [style.animation-delay]="i * 0.5 + 's'"
          />
        </g>
      </svg>
    </div>
  `,
  styles: [`
    @keyframes beam-animation {
      0% {
        stroke-dashoffset: 1000;
        opacity: 0;
      }
      10% {
        opacity: 1;
      }
      90% {
        opacity: 1;
      }
      100% {
        stroke-dashoffset: 0;
        opacity: 0;
      }
    }

    .beam {
      stroke-dasharray: 1000;
      stroke-dashoffset: 1000;
      animation: beam-animation 8s ease-in-out infinite;
    }
  `]
})
export class BackgroundBeamsComponent {
  beams = [
    { path: 'M 0 100 Q 250 50 500 100 T 1000 100' },
    { path: 'M 0 200 Q 300 150 600 200 T 1200 200' },
    { path: 'M 0 300 Q 350 250 700 300 T 1400 300' },
    { path: 'M 100 0 Q 150 250 200 500 T 300 1000' },
    { path: 'M 300 0 Q 350 300 400 600 T 500 1200' }
  ];
}
