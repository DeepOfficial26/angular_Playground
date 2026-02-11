import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval, Subject, Subscription } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { takeUntil } from 'rxjs/operators';
import { PlaygroundLayoutComponent } from '../../shared/components/playground-layout/playground-layout.component';

@Component({
  selector: 'app-async-patterns',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent],
  template: `
    <app-playground-layout
      [title]="'Async Patterns'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Async Pipe</h3>
        <p>Value: {{ data$ | async }}</p>
        <p>Auto-subscribes and unsubscribes</p>
        <button class="btn btn-primary" (click)="updateObservable()">Update Observable</button>
      </div>

      <div class="card">
        <h3>Manual Subscribe</h3>
        <p>Manual Value: {{ manualValue }}</p>
        <p>Subscriptions: {{ subscriptionCount }}</p>
        <button class="btn btn-primary" (click)="manualSubscribe()">Subscribe</button>
        <button class="btn btn-secondary" (click)="manualUnsubscribe()">Unsubscribe</button>
      </div>

      <div class="card">
        <h3>takeUntilDestroyed</h3>
        <p>Auto-cleanup on component destroy</p>
        <p>Active: {{ takeUntilActive }}</p>
        <button class="btn btn-primary" (click)="demoTakeUntilDestroyed()">Start</button>
      </div>

      <div class="card">
        <h3>Effect Cleanup</h3>
        <p>Signal Value: {{ effectSignal() }}</p>
        <button class="btn btn-primary" (click)="updateEffectSignal()">Update</button>
        <p>Effects automatically cleanup</p>
      </div>
    </app-playground-layout>
  `
})
export class AsyncPatternsComponent {
  explanation = `
    Async Patterns in Angular:
    - async pipe: Automatic subscription management
    - Manual subscribe: Requires explicit unsubscribe
    - takeUntilDestroyed: RxJS operator for cleanup
    - effect cleanup: Signals handle cleanup automatically
    
    Interview focus: When to use async pipe vs manual, memory leaks, cleanup patterns
  `;

  codeExample = `
// Async Pipe (Recommended)
{{ data$ | async }}

// Manual Subscribe (Requires cleanup)
private sub = this.data$.subscribe(value => {
  this.value = value;
});

ngOnDestroy() {
  this.sub.unsubscribe();
}

// takeUntilDestroyed (Angular 16+)
this.data$.pipe(
  takeUntilDestroyed()
).subscribe();

// Effect (Automatic cleanup)
effect(() => {
  const value = this.signal();
  // Cleanup function
  return () => {
    // Cleanup logic
  };
});
  `;

  private dataSubject = new Subject<number>();
  data$ = this.dataSubject.asObservable();
  
  manualValue = 0;
  subscriptionCount = 0;
  private manualSubscription?: Subscription;
  
  takeUntilActive = false;
  private takeUntilSubscription?: Subscription;
  
  effectSignal = signal(0);

  constructor() {
    // Initialize with async pipe
    this.dataSubject.next(0);
  }

  updateObservable(): void {
    this.dataSubject.next(Math.floor(Math.random() * 100));
  }

  manualSubscribe(): void {
    if (this.manualSubscription) {
      this.manualSubscription.unsubscribe();
    }
    
    this.manualSubscription = interval(1000).subscribe(value => {
      this.manualValue = value;
      this.subscriptionCount++;
    });
  }

  manualUnsubscribe(): void {
    if (this.manualSubscription) {
      this.manualSubscription.unsubscribe();
      this.manualSubscription = undefined;
      console.log('Manually unsubscribed');
    }
  }

  demoTakeUntilDestroyed(): void {
    if (this.takeUntilSubscription) {
      this.takeUntilSubscription.unsubscribe();
    }
    
    this.takeUntilActive = true;
    this.takeUntilSubscription = interval(500).pipe(
      takeUntilDestroyed()
    ).subscribe(value => {
      console.log('takeUntilDestroyed value:', value);
      if (value >= 10) {
        this.takeUntilActive = false;
      }
    });
  }

  updateEffectSignal(): void {
    this.effectSignal.update(v => v + 1);
  }
}
