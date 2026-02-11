import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { forkJoin, combineLatest, of } from 'rxjs';
import { catchError, delay } from 'rxjs/operators';
import { PlaygroundLayoutComponent } from '../../../shared/components/playground-layout/playground-layout.component';

@Component({
  selector: 'app-dashboard-data-stream',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent],
  template: `
    <app-playground-layout
      [title]="'Machine Coding: Dashboard Data Stream'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Dashboard Data</h3>
        <button class="btn btn-primary" (click)="loadWithForkJoin()">Load with forkJoin</button>
        <button class="btn btn-primary" (click)="loadWithCombineLatest()">Load with combineLatest</button>
        <button class="btn btn-primary" (click)="loadWithErrorIsolation()">Load with Error Isolation</button>
        <button class="btn btn-secondary" (click)="reset()">Reset</button>
      </div>

      <div class="card">
        <h3>Data Status</h3>
        <p>Users: {{ users().length > 0 ? users().length + ' loaded' : 'Not loaded' }}</p>
        <p>Orders: {{ orders().length > 0 ? orders().length + ' loaded' : 'Not loaded' }}</p>
        <p>Analytics: {{ analytics() ? 'Loaded' : 'Not loaded' }}</p>
        <p>Loading: {{ isLoading() }}</p>
        @if (error()) {
          <p class="error">Error: {{ error() }}</p>
        }
      </div>

      <div class="card">
        <h3>Users</h3>
        @for (user of users(); track user.id) {
          <div class="data-item">{{ user.name }} ({{ user.email }})</div>
        }
      </div>

      <div class="card">
        <h3>Orders</h3>
        @for (order of orders(); track order.id) {
          <div class="data-item">Order #{{ order.id }}: \${{ order.amount }}</div>
        }
      </div>

      <div class="card">
        <h3>Analytics</h3>
        @if (analytics()) {
          <pre>{{ analytics() | json }}</pre>
        }
      </div>

      <div class="card">
        <h3>Key Features</h3>
        <ul>
          <li>✅ Multiple API calls</li>
          <li>✅ forkJoin (wait for all)</li>
          <li>✅ combineLatest (emit on any change)</li>
          <li>✅ Error isolation</li>
          <li>✅ Loading states</li>
        </ul>
      </div>
    </app-playground-layout>
  `,
  styles: [`
    .data-item {
      padding: 8px;
      background: #f8f9fa;
      margin: 5px 0;
      border-radius: 4px;
    }

    .error {
      color: #dc3545;
      font-weight: bold;
    }
  `]
})
export class DashboardDataStreamComponent {
  explanation = `
    Dashboard Data Stream - Machine Coding Scenario:
    Requirements:
    1. Load data from multiple APIs
    2. Combine multiple observables
    3. Handle errors without breaking entire stream
    4. Show loading states
    5. Update when any source changes
    
    Key RxJS operators:
    - forkJoin: Wait for all observables to complete
    - combineLatest: Emit when any observable emits
    - catchError: Isolate errors per stream
  `;

  codeExample = `
// forkJoin - Wait for all
forkJoin({
  users: this.loadUsers(),
  orders: this.loadOrders(),
  analytics: this.loadAnalytics()
}).subscribe(data => {
  this.users.set(data.users);
  this.orders.set(data.orders);
  this.analytics.set(data.analytics);
});

// combineLatest - Emit on any change
combineLatest([
  this.users$,
  this.orders$,
  this.analytics$
]).subscribe(([users, orders, analytics]) => {
  // Update dashboard
});

// Error isolation
forkJoin({
  users: this.loadUsers().pipe(
    catchError(() => of([]))
  ),
  orders: this.loadOrders().pipe(
    catchError(() => of([]))
  )
})
  `;

  users = signal<Array<{ id: number; name: string; email: string }>>([]);
  orders = signal<Array<{ id: number; amount: number }>>([]);
  analytics = signal<any>(null);
  isLoading = signal(false);
  error = signal<string | null>(null);

  loadWithForkJoin(): void {
    this.isLoading.set(true);
    this.error.set(null);

    forkJoin({
      users: this.mockLoadUsers(),
      orders: this.mockLoadOrders(),
      analytics: this.mockLoadAnalytics()
    }).pipe(
      catchError(err => {
        this.error.set(err.message);
        return of({ users: [], orders: [], analytics: null });
      })
    ).subscribe(data => {
      this.users.set(data.users);
      this.orders.set(data.orders);
      this.analytics.set(data.analytics);
      this.isLoading.set(false);
    });
  }

  loadWithCombineLatest(): void {
    this.isLoading.set(true);
    this.error.set(null);

    combineLatest([
      this.mockLoadUsers(),
      this.mockLoadOrders(),
      this.mockLoadAnalytics()
    ]).pipe(
      catchError(err => {
        this.error.set(err.message);
        return of([[], [], null]);
      })
    ).subscribe(([users, orders, analytics]) => {
      this.users.set(users as Array<{ id: number; name: string; email: string }>);
      this.orders.set(orders as Array<{ id: number; amount: number }>);
      this.analytics.set(analytics);
      this.isLoading.set(false);
    });
  }

  loadWithErrorIsolation(): void {
    this.isLoading.set(true);
    this.error.set(null);

    forkJoin({
      users: this.mockLoadUsers().pipe(
        catchError(() => {
          console.log('Users failed, using empty array');
          return of([]);
        })
      ),
      orders: this.mockLoadOrders().pipe(
        catchError(() => {
          console.log('Orders failed, using empty array');
          return of([]);
        })
      ),
      analytics: this.mockLoadAnalytics().pipe(
        catchError(() => {
          console.log('Analytics failed, using null');
          return of(null);
        })
      )
    }).subscribe(data => {
      this.users.set(data.users);
      this.orders.set(data.orders);
      this.analytics.set(data.analytics);
      this.isLoading.set(false);
    });
  }

  reset(): void {
    this.users.set([]);
    this.orders.set([]);
    this.analytics.set(null);
    this.error.set(null);
  }

  private mockLoadUsers() {
    const users = [
      { id: 1, name: 'John Doe', email: 'john@example.com' },
      { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
      { id: 3, name: 'Bob Johnson', email: 'bob@example.com' }
    ];
    return of(users).pipe(delay(1000));
  }

  private mockLoadOrders() {
    const orders = [
      { id: 1, amount: 99.99 },
      { id: 2, amount: 149.50 },
      { id: 3, amount: 79.99 }
    ];
    return of(orders).pipe(delay(1500));
  }

  private mockLoadAnalytics() {
    const analytics = {
      totalRevenue: 10000,
      totalUsers: 150,
      growthRate: 12.5
    };
    return of(analytics).pipe(delay(800));
  }
}
