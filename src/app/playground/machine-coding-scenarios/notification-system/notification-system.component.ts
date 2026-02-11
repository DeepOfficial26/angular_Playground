import { Component, Injectable, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, BehaviorSubject } from 'rxjs';
import { PlaygroundLayoutComponent } from '../../../shared/components/playground-layout/playground-layout.component';

export interface Notification {
  id: number;
  message: string;
  type: 'success' | 'error' | 'info' | 'warning';
  timestamp: Date;
}

@Injectable({ providedIn: 'root' })
export class NotificationService {
  private notifications$ = new BehaviorSubject<Notification[]>([]);
  private notificationId = 0;

  getNotifications() {
    return this.notifications$.asObservable();
  }

  add(notification: Omit<Notification, 'id' | 'timestamp'>): void {
    const newNotification: Notification = {
      ...notification,
      id: ++this.notificationId,
      timestamp: new Date()
    };
    this.notifications$.next([
      ...this.notifications$.value,
      newNotification
    ]);

    // Auto-remove after 5 seconds
    setTimeout(() => {
      this.remove(newNotification.id);
    }, 5000);
  }

  remove(id: number): void {
    this.notifications$.next(
      this.notifications$.value.filter(n => n.id !== id)
    );
  }

  clear(): void {
    this.notifications$.next([]);
  }
}

@Component({
  selector: 'app-notification-system',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent],
  template: `
    <app-playground-layout
      [title]="'Machine Coding: Notification System'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Notification System</h3>
        <div class="notification-buttons">
          <button class="btn btn-primary" (click)="showSuccess()">Success</button>
          <button class="btn btn-primary" (click)="showError()">Error</button>
          <button class="btn btn-primary" (click)="showInfo()">Info</button>
          <button class="btn btn-primary" (click)="showWarning()">Warning</button>
          <button class="btn btn-secondary" (click)="clearAll()">Clear All</button>
        </div>
      </div>

      <div class="card">
        <h3>Notifications</h3>
        <div class="notifications-container">
          @for (notification of notifications(); track notification.id) {
            <div class="notification" [class]="notification.type">
              <span>{{ notification.message }}</span>
              <button class="close-btn" (click)="remove(notification.id)">×</button>
            </div>
          }
          @if (notifications().length === 0) {
            <p class="no-notifications">No notifications</p>
          }
        </div>
      </div>

      <div class="card">
        <h3>Key Features</h3>
        <ul>
          <li>✅ Subject-based event bus</li>
          <li>✅ Replay on refresh (BehaviorSubject)</li>
          <li>✅ Auto-dismiss after 5 seconds</li>
          <li>✅ Multiple notification types</li>
          <li>✅ Manual dismiss</li>
        </ul>
      </div>
    </app-playground-layout>
  `,
  styles: [`
    .notification-buttons {
      display: flex;
      gap: 10px;
      flex-wrap: wrap;
      margin-bottom: 20px;
    }

    .notifications-container {
      min-height: 200px;
    }

    .notification {
      display: flex;
      justify-content: space-between;
      align-items: center;
      padding: 15px;
      margin: 10px 0;
      border-radius: 4px;
      border-left: 4px solid;
    }

    .notification.success {
      background: #d4edda;
      border-color: #28a745;
      color: #155724;
    }

    .notification.error {
      background: #f8d7da;
      border-color: #dc3545;
      color: #721c24;
    }

    .notification.info {
      background: #d1ecf1;
      border-color: #17a2b8;
      color: #0c5460;
    }

    .notification.warning {
      background: #fff3cd;
      border-color: #ffc107;
      color: #856404;
    }

    .close-btn {
      background: none;
      border: none;
      font-size: 20px;
      cursor: pointer;
      margin-left: 10px;
    }

    .no-notifications {
      color: #6c757d;
      font-style: italic;
      text-align: center;
      padding: 20px;
    }
  `]
})
export class NotificationSystemComponent {
  explanation = `
    Notification System - Machine Coding Scenario:
    Requirements:
    1. Subject-based event bus
    2. Replay notifications on refresh (BehaviorSubject)
    3. Auto-dismiss after timeout
    4. Multiple notification types
    5. Manual dismiss
    
    Key RxJS patterns:
    - BehaviorSubject: Maintains state, replays to new subscribers
    - Service-based architecture: Centralized notification management
  `;

  codeExample = `
// Notification Service
@Injectable({ providedIn: 'root' })
export class NotificationService {
  private notifications$ = new BehaviorSubject<Notification[]>([]);

  add(notification: Notification): void {
    this.notifications$.next([
      ...this.notifications$.value,
      notification
    ]);
  }

  getNotifications() {
    return this.notifications$.asObservable();
  }
}

// Component
constructor(private notificationService: NotificationService) {
  this.notificationService.getNotifications().subscribe(notifications => {
    this.notifications.set(notifications);
  });
}
  `;

  notifications = signal<Notification[]>([]);

  constructor(private notificationService: NotificationService) {
    this.notificationService.getNotifications().subscribe(notifications => {
      this.notifications.set(notifications);
    });
  }

  showSuccess(): void {
    this.notificationService.add({
      message: 'Operation completed successfully!',
      type: 'success'
    });
  }

  showError(): void {
    this.notificationService.add({
      message: 'An error occurred. Please try again.',
      type: 'error'
    });
  }

  showInfo(): void {
    this.notificationService.add({
      message: 'Here is some information for you.',
      type: 'info'
    });
  }

  showWarning(): void {
    this.notificationService.add({
      message: 'Warning: This action cannot be undone.',
      type: 'warning'
    });
  }

  remove(id: number): void {
    this.notificationService.remove(id);
  }

  clearAll(): void {
    this.notificationService.clear();
  }
}
