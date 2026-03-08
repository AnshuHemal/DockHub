import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-text-generate-effect',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div [class]="className">
      <span 
        *ngFor="let word of words; let i = index"
        [class]="'inline-block opacity-0 animate-fade-in'"
        [style.animation-delay]="(i * 0.1) + 's'">
        {{ word }}&nbsp;
      </span>
    </div>
  `,
  styles: [`
    @keyframes fade-in {
      from {
        opacity: 0;
        transform: translateY(10px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }

    .animate-fade-in {
      animation: fade-in 0.5s ease-out forwards;
    }
  `]
})
export class TextGenerateEffectComponent implements OnInit {
  @Input() text: string = '';
  @Input() className: string = '';
  words: string[] = [];

  ngOnInit(): void {
    this.words = this.text.split(' ');
  }
}
