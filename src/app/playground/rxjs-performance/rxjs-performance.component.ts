import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval, Subject, Subscription } from 'rxjs';
import { shareReplay, take, takeUntil } from 'rxjs/operators';
import { PlaygroundLayoutComponent } from '../../shared/components/playground-layout/playground-layout.component';

@Component({
  selector: 'app-rxjs-performance',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent],
  template: `
    <app-playground-layout
      [title]="'RxJS Performance & Memory'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Memory Leak Demo</h3>
        <button class="btn btn-primary" (click)="createLeak()">Create Memory Leak</button>
        <button class="btn btn-secondary" (click)="cleanup()">Cleanup</button>
        <p>Active subscriptions: {{ activeSubscriptions }}</p>
        <p class="warning">⚠️ Watch memory usage in DevTools</p>
      </div>

      <div class="card">
        <h3>shareReplay Pitfalls</h3>
        <button class="btn btn-primary" (click)="demoShareReplayLeak()">shareReplay without refCount</button>
        <p>shareReplay(1) keeps subscription alive forever without refCount</p>
      </div>

      <div class="card">
        <h3>Subscription Explosion</h3>
        <button class="btn btn-primary" (click)="demoSubscriptionExplosion()">Create Many Subscriptions</button>
        <button class="btn btn-secondary" (click)="clearSubscriptions()">Clear All</button>
        <p>Subscriptions: {{ subscriptionCount }}</p>
      </div>

      <div class="card">
        <h3>Best Practices</h3>
        <button class="btn btn-primary" (click)="demoBestPractices()">Proper Cleanup</button>
        <p>Uses takeUntilDestroyed pattern</p>
      </div>
    </app-playground-layout>
  `
})
export class RxjsPerformanceComponent {
  explanation = `
    RxJS Performance & Memory Management:
    - Memory leaks: Forgetting to unsubscribe
    - shareReplay pitfalls: Without refCount, keeps subscription alive
    - Subscription explosion: Creating too many subscriptions
    - Best practices: takeUntilDestroyed, async pipe, explicit cleanup
    
    Interview focus: Memory management, leak detection, cleanup patterns
  `;

  codeExample = `
// Memory Leak - BAD
interval(1000).subscribe(value => {
  // Never unsubscribed!
});

// shareReplay Pitfall - BAD
const shared$ = api$.pipe(shareReplay(1));
// Keeps subscription alive forever

// shareReplay with refCount - GOOD
const shared$ = api$.pipe(
  shareReplay({ bufferSize: 1, refCount: true })
);

// Proper Cleanup - GOOD
source$.pipe(
  takeUntilDestroyed()
).subscribe();

// Or with async pipe (automatic cleanup)
{{ data$ | async }}
  `;

  activeSubscriptions = 0;
  subscriptionCount = 0;
  private subscriptions: Subscription[] = [];
  private leakSubscriptions: Subscription[] = [];

  createLeak(): void {
    console.log('Creating memory leak...');
    for (let i = 0; i < 10; i++) {
      const sub = interval(100).subscribe(() => {
        // Never unsubscribed - memory leak!
      });
      this.leakSubscriptions.push(sub);
      this.activeSubscriptions++;
    }
    console.log('Memory leak created. Check DevTools Memory tab.');
  }

  cleanup(): void {
    console.log('Cleaning up...');
    this.leakSubscriptions.forEach(sub => sub.unsubscribe());
    this.leakSubscriptions = [];
    this.activeSubscriptions = 0;
    console.log('Cleanup complete');
  }

  demoShareReplayLeak(): void {
    console.log('=== shareReplay Leak Demo ===');
    const source$ = interval(1000).pipe(
      shareReplay(1)
      // Missing refCount: true - keeps subscription alive
    );

    console.log('Subscribing to shared observable...');
    source$.subscribe(value => console.log('Value:', value));
    
    console.log('Even after component destroy, subscription may persist');
    console.log('Solution: Use shareReplay({ bufferSize: 1, refCount: true })');
  }

  demoSubscriptionExplosion(): void {
    console.log('=== Subscription Explosion Demo ===');
    for (let i = 0; i < 100; i++) {
      const sub = interval(1000).pipe(take(1)).subscribe(() => {
        // Many subscriptions
      });
      this.subscriptions.push(sub);
      this.subscriptionCount++;
    }
    console.log(`Created ${this.subscriptionCount} subscriptions`);
  }

  clearSubscriptions(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    this.subscriptions = [];
    this.subscriptionCount = 0;
    console.log('All subscriptions cleared');
  }

  demoBestPractices(): void {
    console.log('=== Best Practices Demo ===');
    
    // Pattern 1: takeUntilDestroyed
    const destroy$ = new Subject<void>();
    interval(1000).pipe(
      takeUntil(destroy$)
    ).subscribe(value => {
      console.log('Properly managed subscription:', value);
      if (value === 3) {
        destroy$.next();
        destroy$.complete();
        console.log('Subscription cleaned up');
      }
    });

    // Pattern 2: Limited take
    interval(500).pipe(
      take(5)
    ).subscribe(value => {
      console.log('Auto-completing subscription:', value);
    });
  }
}
