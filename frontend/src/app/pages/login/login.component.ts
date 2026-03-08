import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../services/auth.service';
import { TextGenerateEffectComponent } from '../../components/ui/text-generate-effect.component';
import { BackgroundBeamsComponent } from '../../components/ui/background-beams.component';
import { SpotlightComponent } from '../../components/ui/spotlight.component';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    TextGenerateEffectComponent,
    BackgroundBeamsComponent,
    SpotlightComponent
  ],
  template: `
    <div class="min-h-screen flex items-center justify-center bg-[#0f0f0f] relative overflow-hidden">
      <!-- Background effects -->
      <app-spotlight color="rgba(59, 130, 246, 0.2)"></app-spotlight>
      <app-background-beams></app-background-beams>
      
      <!-- Subtle grid background -->
      <div class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
      
      <!-- Interactive gradient orb that follows cursor -->
      <div class="gradient-orb absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-500/10 to-purple-500/10 rounded-full blur-3xl transition-transform duration-300 ease-out pointer-events-none"></div>

      <!-- Login Container -->
      <div class="relative z-10 w-full max-w-md px-6 animate-fade-in">
        <!-- Logo -->
        <div class="flex justify-center mb-8">
          <div class="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20 hover:scale-110 transition-transform duration-300">
            <svg class="w-9 h-9 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
            </svg>
          </div>
        </div>

        <!-- Title with text generate effect -->
        <div class="text-center mb-10">
          <app-text-generate-effect 
            text="Sign in to DockHub"
            className="text-3xl font-bold text-white mb-2">
          </app-text-generate-effect>
          <p class="text-gray-400 text-sm animate-fade-in-delay">Choose your preferred sign-in method</p>
        </div>

        <!-- OAuth Buttons -->
        <div class="space-y-3">
          <!-- Google -->
          <button 
            (click)="loginWith('google')"
            class="w-full h-12 bg-[#1a1a1a] hover:bg-[#242424] text-white rounded-lg flex items-center justify-center gap-3 transition-all duration-200 border border-[#2a2a2a] hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/20 group cursor-pointer">
            <svg class="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 24 24">
              <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
              <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
              <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
              <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
            </svg>
            <span class="font-medium text-sm">Sign in with Google</span>
          </button>

          <!-- GitHub -->
          <button 
            (click)="loginWith('github')"
            class="w-full h-12 bg-[#1a1a1a] hover:bg-[#242424] text-white rounded-lg flex items-center justify-center gap-3 transition-all duration-200 border border-[#2a2a2a] hover:border-purple-500/50 hover:shadow-lg hover:shadow-purple-500/20 group cursor-pointer">
            <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
            </svg>
            <span class="font-medium text-sm">Sign in with GitHub</span>
          </button>

          <!-- Microsoft -->
          <button 
            (click)="loginWith('microsoft')"
            class="w-full h-12 bg-[#1a1a1a] hover:bg-[#242424] text-white rounded-lg flex items-center justify-center gap-3 transition-all duration-200 border border-[#2a2a2a] hover:border-green-500/50 hover:shadow-lg hover:shadow-green-500/20 group cursor-pointer">
            <svg class="w-5 h-5 group-hover:scale-110 transition-transform" viewBox="0 0 23 23">
              <path fill="#f35325" d="M1 1h10v10H1z"/>
              <path fill="#81bc06" d="M12 1h10v10H12z"/>
              <path fill="#05a6f0" d="M1 12h10v10H1z"/>
              <path fill="#ffba08" d="M12 12h10v10H12z"/>
            </svg>
            <span class="font-medium text-sm">Sign in with Microsoft</span>
          </button>

          <!-- Steam -->
          <button 
            (click)="loginWith('steam')"
            class="w-full h-12 bg-[#1a1a1a] hover:bg-[#242424] text-white rounded-lg flex items-center justify-center gap-3 transition-all duration-200 border border-[#2a2a2a] hover:border-cyan-500/50 hover:shadow-lg hover:shadow-cyan-500/20 group cursor-pointer">
            <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
              <path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0zM7.54 18.21l-1.473-.61c.262.543.714.999 1.314 1.25 1.297.539 2.793-.076 3.332-1.375.263-.63.264-1.319.005-1.949s-.75-1.121-1.377-1.383c-.624-.26-1.29-.249-1.878-.03l1.523.63c.956.4 1.409 1.5 1.009 2.455-.397.957-1.497 1.41-2.454 1.012H7.54zm11.415-9.303c0-1.662-1.353-3.015-3.015-3.015-1.665 0-3.015 1.353-3.015 3.015 0 1.665 1.35 3.015 3.015 3.015 1.663 0 3.015-1.35 3.015-3.015zm-5.273-.005c0-1.252 1.013-2.266 2.265-2.266 1.249 0 2.266 1.014 2.266 2.266 0 1.251-1.017 2.265-2.266 2.265-1.253 0-2.265-1.014-2.265-2.265z"/>
            </svg>
            <span class="font-medium text-sm">Sign in with Steam</span>
          </button>

          <!-- Apple -->
          <button 
            (click)="loginWith('apple')"
            class="w-full h-12 bg-[#1a1a1a] hover:bg-[#242424] text-white rounded-lg flex items-center justify-center gap-3 transition-all duration-200 border border-[#2a2a2a] hover:border-gray-500/50 hover:shadow-lg hover:shadow-gray-500/20 group cursor-pointer">
            <svg class="w-5 h-5 group-hover:scale-110 transition-transform" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09l.01-.01zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z"/>
            </svg>
            <span class="font-medium text-sm">Sign in with Apple</span>
          </button>
        </div>

        <!-- Footer -->
        <div class="mt-8 text-center">
          <p class="text-xs text-gray-500">
            By signing in, you agree to our 
            <a href="#" class="text-blue-500 hover:text-blue-400 transition-colors cursor-pointer">Terms of Service</a> and 
            <a href="#" class="text-blue-500 hover:text-blue-400 transition-colors cursor-pointer">Privacy Policy</a>
          </p>
        </div>
      </div>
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
      animation: fade-in 0.5s ease-out;
    }

    .animate-fade-in-delay {
      animation: fade-in 0.5s ease-out 0.2s both;
    }
  `]
})
export class LoginComponent implements OnInit, OnDestroy {
  private handleMouseMove!: (e: MouseEvent) => void;

  constructor(private authService: AuthService) {}

  ngOnInit(): void {
    // Cursor follow effect for gradient orb
    this.handleMouseMove = (e: MouseEvent) => {
      const orb = document.querySelector('.gradient-orb') as HTMLElement;
      if (orb) {
        const x = e.clientX;
        const y = e.clientY;
        
        // Calculate position with smooth offset
        const moveX = (x - window.innerWidth / 2) * 0.15;
        const moveY = (y - window.innerHeight / 2) * 0.15;
        
        orb.style.transform = `translate(${moveX}px, ${moveY}px)`;
      }
    };

    window.addEventListener('mousemove', this.handleMouseMove);
  }

  ngOnDestroy(): void {
    window.removeEventListener('mousemove', this.handleMouseMove);
  }

  loginWith(provider: 'google' | 'github' | 'microsoft' | 'steam' | 'apple'): void {
    this.authService.loginWithProvider(provider);
  }
}
