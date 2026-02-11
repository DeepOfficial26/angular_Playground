import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute, RouterLink, RouterOutlet } from '@angular/router';
import { PlaygroundLayoutComponent } from '../../shared/components/playground-layout/playground-layout.component';

@Component({
  selector: 'app-routing-playground',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent, RouterLink],
  template: `
    <app-playground-layout
      [title]="'Angular Routing'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Route Parameters</h3>
        <p>Current Route: {{ currentRoute }}</p>
        <p>Route Params: {{ routeParams | json }}</p>
        <p>Query Params: {{ queryParams | json }}</p>
        <button class="btn btn-primary" (click)="navigateWithParams()">Navigate with Params</button>
      </div>

      <div class="card">
        <h3>Lazy Loading</h3>
        <p>Routes are lazy-loaded using loadComponent</p>
        <a routerLink="/playground/rxjs-basics" class="btn btn-primary">Navigate to RxJS Basics</a>
      </div>

      <div class="card">
        <h3>Route Guards</h3>
        <p>Check core/guards/auth.guard.ts for guard implementation</p>
        <button class="btn btn-primary" (click)="toggleAuth()">Toggle Auth</button>
        <p>Auth Status: {{ isAuthenticated }}</p>
      </div>

      <div class="card">
        <h3>Route Data & Resolvers</h3>
        <p>Route Data: {{ routeData | json }}</p>
        <p>Resolvers can pre-fetch data before route activation</p>
      </div>
    </app-playground-layout>
  `
})
export class RoutingPlaygroundComponent {
  explanation = `
    Angular Routing:
    - Standalone routes with loadComponent
    - Route parameters and query params
    - Route guards (CanActivate, CanDeactivate)
    - Route resolvers (pre-fetch data)
    - Route-level providers
    
    Interview focus: Lazy loading, guards, route data, navigation
  `;

  codeExample = `
// Lazy loading
{
  path: 'feature',
  loadComponent: () => import('./feature.component')
}

// Route params
this.route.params.subscribe(params => {
  const id = params['id'];
});

// Query params
this.route.queryParams.subscribe(params => {
  const page = params['page'];
});

// Navigation
this.router.navigate(['/path'], {
  queryParams: { page: 1 },
  fragment: 'section'
});

// Guards
export const authGuard: CanActivateFn = () => {
  return inject(AuthService).isAuthenticated();
};
  `;

  private router = inject(Router);
  private route = inject(ActivatedRoute);
  
  currentRoute = '';
  routeParams: any = {};
  queryParams: any = {};
  routeData: any = {};
  isAuthenticated = false;

  constructor() {
    this.router.events.subscribe(() => {
      this.currentRoute = this.router.url;
    });

    this.route.params.subscribe(params => {
      this.routeParams = params;
    });

    this.route.queryParams.subscribe(params => {
      this.queryParams = params;
    });

    this.route.data.subscribe(data => {
      this.routeData = data;
    });

    this.isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  }

  navigateWithParams(): void {
    this.router.navigate(['/playground/rxjs-basics'], {
      queryParams: { demo: 'true', timestamp: Date.now() }
    });
  }

  toggleAuth(): void {
    this.isAuthenticated = !this.isAuthenticated;
    localStorage.setItem('isAuthenticated', String(this.isAuthenticated));
  }
}
