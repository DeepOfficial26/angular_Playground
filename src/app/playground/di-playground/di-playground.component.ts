import { Component, inject, Injectable, InjectionToken, Optional } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PlaygroundLayoutComponent } from '../../shared/components/playground-layout/playground-layout.component';
import { DiChildComponent } from './di-child.component';
import { DiHierarchyComponent } from './di-hierarchy.component';

// Injection Token
export const API_URL = new InjectionToken<string>('API_URL');
export const CONFIG = new InjectionToken<{ apiUrl: string }>('CONFIG');

// Services
@Injectable({ providedIn: 'root' })
export class RootService {
  name = 'RootService';
}

@Injectable()
export class ComponentService {
  name = 'ComponentService';
}

@Injectable()
export class OptionalService {
  name = 'OptionalService';
}

@Component({
  selector: 'app-di-playground',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent, DiChildComponent, DiHierarchyComponent],
  providers: [
    ComponentService,
    { provide: API_URL, useValue: 'https://api.example.com' },
    { provide: CONFIG, useValue: { apiUrl: 'https://api.example.com' } }
  ],
  template: `
    <app-playground-layout
      [title]="'Dependency Injection'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>providedIn: 'root'</h3>
        <p>Service: {{ rootService.name }}</p>
        <p>Singleton across entire app</p>
      </div>

      <div class="card">
        <h3>Component-level Provider</h3>
        <p>Service: {{ componentService.name }}</p>
        <p>New instance per component</p>
        <app-di-child></app-di-child>
      </div>

      <div class="card">
        <h3>InjectionToken</h3>
        <p>API URL: {{ apiUrl }}</p>
        <p>Config: {{ config | json }}</p>
      </div>

      <div class="card">
        <h3>Optional Injection</h3>
        <p>Optional Service: {{ optionalService?.name || 'Not provided' }}</p>
      </div>

      <div class="card">
        <h3>Injection Modifiers</h3>
        <p>Check console for injection hierarchy</p>
        <app-di-hierarchy></app-di-hierarchy>
      </div>
    </app-playground-layout>
  `
})
export class DiPlaygroundComponent {
  explanation = `
    Dependency Injection in Angular:
    - providedIn: 'root' - Singleton service
    - Component providers - New instance per component
    - InjectionToken - For non-class dependencies
    - Optional injection - @Optional() decorator
    - Injection modifiers: @Self, @SkipSelf, @Host
    
    Interview focus: DI hierarchy, provider scope, injection tokens
  `;

  codeExample = `
// providedIn: 'root'
@Injectable({ providedIn: 'root' })
export class MyService {}

// Component provider
@Component({
  providers: [MyService]
})

// InjectionToken
export const API_URL = new InjectionToken<string>('API_URL');
providers: [{ provide: API_URL, useValue: 'https://api.com' }]

// inject() function (Angular 14+)
constructor() {
  const service = inject(MyService);
}

// Optional
constructor(@Optional() private service?: MyService) {}
  `;

  // Using inject() function
  rootService = inject(RootService);
  componentService = inject(ComponentService);
  apiUrl = inject(API_URL);
  config = inject(CONFIG, { optional: true });
  optionalService = inject(OptionalService, { optional: true });
}
