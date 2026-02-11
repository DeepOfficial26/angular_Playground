import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive],
  template: `
    <div class="app-container">
      <nav class="sidebar">
        <h1>Angular RxJS<br/>Interview Playground</h1>
        
        <div class="nav-section">
          <h3>RxJS Playground</h3>
          <a routerLink="/playground/rxjs-basics" routerLinkActive="active">RxJS Basics</a>
          <a routerLink="/playground/rxjs-operators" routerLinkActive="active">RxJS Operators</a>
          <a routerLink="/playground/rxjs-subjects" routerLinkActive="active">RxJS Subjects</a>
          <a routerLink="/playground/rxjs-higher-order" routerLinkActive="active">Higher-Order Observables</a>
          <a routerLink="/playground/rxjs-error-handling" routerLinkActive="active">Error Handling</a>
          <a routerLink="/playground/rxjs-performance" routerLinkActive="active">Performance & Memory</a>
        </div>

        <div class="nav-section">
          <h3>Angular Core</h3>
          <a routerLink="/playground/angular-signals" routerLinkActive="active">Signals</a>
          <a routerLink="/playground/change-detection" routerLinkActive="active">Change Detection</a>
          <a routerLink="/playground/di-playground" routerLinkActive="active">Dependency Injection</a>
          <a routerLink="/playground/routing-playground" routerLinkActive="active">Routing</a>
          <a routerLink="/playground/forms-playground" routerLinkActive="active">Forms</a>
          <a routerLink="/playground/async-patterns" routerLinkActive="active">Async Patterns</a>
        </div>

        <div class="nav-section">
          <h3>Machine Coding</h3>
          <a routerLink="/playground/machine-coding/debounced-search" routerLinkActive="active">Debounced Search</a>
          <a routerLink="/playground/machine-coding/infinite-scroll" routerLinkActive="active">Infinite Scroll</a>
          <a routerLink="/playground/machine-coding/auto-save-form" routerLinkActive="active">Auto-Save Form</a>
          <a routerLink="/playground/machine-coding/notification-system" routerLinkActive="active">Notification System</a>
          <a routerLink="/playground/machine-coding/dashboard-data-stream" routerLinkActive="active">Dashboard Data Stream</a>
        </div>
      </nav>

      <main class="main-content">
        <router-outlet></router-outlet>
      </main>
    </div>
  `,
  styles: [`
    .app-container {
      display: flex;
      min-height: 100vh;
    }

    .sidebar {
      width: 280px;
      background: #2c3e50;
      color: white;
      padding: 20px;
      overflow-y: auto;
      position: fixed;
      height: 100vh;
    }

    .sidebar h1 {
      font-size: 20px;
      margin-bottom: 30px;
      color: #3498db;
      line-height: 1.4;
    }

    .nav-section {
      margin-bottom: 30px;
    }

    .nav-section h3 {
      font-size: 14px;
      text-transform: uppercase;
      color: #95a5a6;
      margin-bottom: 10px;
      font-weight: 600;
    }

    .sidebar a {
      display: block;
      color: #ecf0f1;
      text-decoration: none;
      padding: 10px 15px;
      border-radius: 4px;
      margin-bottom: 5px;
      transition: background-color 0.2s;
    }

    .sidebar a:hover {
      background-color: #34495e;
    }

    .sidebar a.active {
      background-color: #3498db;
      color: white;
    }

    .main-content {
      flex: 1;
      margin-left: 280px;
      padding: 20px;
      background: #f5f5f5;
    }
  `]
})
export class AppComponent {
  title = 'Angular RxJS Interview Playground';
}
