import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, of, from, interval, Subscription, Subject } from 'rxjs';
import { PlaygroundLayoutComponent } from '../../shared/components/playground-layout/playground-layout.component';

@Component({
  selector: 'app-rxjs-basics',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent],
  template: `
    <app-playground-layout
      [title]="'RxJS Basics'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Observable Creation</h3>
        <button class="btn btn-primary" (click)="demoOf()">of() - Emit values</button>
        <button class="btn btn-primary" (click)="demoFrom()">from() - From array</button>
        <button class="btn btn-primary" (click)="demoInterval()">interval() - Timer</button>
        <button class="btn btn-secondary" (click)="stopInterval()">Stop Interval</button>
      </div>

      <div class="card">
        <h3>Subscription Lifecycle</h3>
        <button class="btn btn-primary" (click)="demoSubscription()">Create Subscription</button>
        <button class="btn btn-secondary" (click)="unsubscribe()">Unsubscribe</button>
        <p>Active Subscriptions: {{ activeSubscriptions }}</p>
      </div>

      <div class="card">
        <h3>Cold vs Hot Observables</h3>
        <button class="btn btn-primary" (click)="demoCold()">Cold Observable</button>
        <button class="btn btn-primary" (click)="demoHot()">Hot Observable</button>
      </div>
    </app-playground-layout>
  `,
  styles: [`
    .card {
      margin-bottom: 20px;
    }

    .card h3 {
      margin-bottom: 15px;
      color: #34495e;
    }

    .btn {
      margin-right: 10px;
      margin-bottom: 10px;
    }
  `]
})
export class RxjsBasicsComponent {
  explanation = `
    RxJS Basics covers fundamental concepts:
    - Observable creation: of(), from(), interval()
    - Subscription lifecycle: subscribe, unsubscribe
    - Cold vs Hot observables: Cold creates new producer per subscription, Hot shares producer
    - Memory management: Always unsubscribe to prevent leaks
  `;

  codeExample = `
// Observable Creation
const values$ = of(1, 2, 3);
const array$ = from([1, 2, 3]);
const timer$ = interval(1000);

// Subscription
const subscription = values$.subscribe({
  next: value => console.log(value),
  error: err => console.error(err),
  complete: () => console.log('Complete')
});

// Unsubscribe
subscription.unsubscribe();

// Cold Observable - new producer per subscription
const cold$ = new Observable(observer => {
  const producer = Math.random();
  observer.next(producer);
});

// Hot Observable - shared producer
const subject = new Subject();
const hot$ = subject.asObservable();
  `;

  activeSubscriptions = 0;
  private intervalSubscription?: Subscription;

  constructor() {}

  demoOf(): void {
    const values$ = of(1, 2, 3, 'hello', { name: 'RxJS' });
    values$.subscribe(value => {
      console.log('of() emitted:', value);
    });
  }

  demoFrom(): void {
    const array$ = from([10, 20, 30]);
    array$.subscribe(value => {
      console.log('from() emitted:', value);
    });
  }

  demoInterval(): void {
    if (this.intervalSubscription) {
      this.intervalSubscription.unsubscribe();
    }
    
    this.intervalSubscription = interval(1000).subscribe(value => {
      console.log('interval() emitted:', value);
    });
    
    this.activeSubscriptions++;
  }

  stopInterval(): void {
    if (this.intervalSubscription) {
      this.intervalSubscription.unsubscribe();
      this.intervalSubscription = undefined;
      this.activeSubscriptions--;
      console.log('Interval stopped');
    }
  }

  demoSubscription(): void {
    const subscription = of('Subscription created').subscribe(value => {
      console.log(value);
    });
    this.activeSubscriptions++;
    
    // Auto-unsubscribe after 2 seconds
    setTimeout(() => {
      subscription.unsubscribe();
      this.activeSubscriptions--;
      console.log('Subscription unsubscribed');
    }, 2000);
  }

  unsubscribe(): void {
    if (this.intervalSubscription) {
      this.intervalSubscription.unsubscribe();
      this.intervalSubscription = undefined;
      this.activeSubscriptions = Math.max(0, this.activeSubscriptions - 1);
    }
  }

  demoCold(): void {
    // Cold: Each subscription gets its own producer
    const cold$ = new Observable(observer => {
      const random = Math.random();
      console.log('Cold producer created:', random);
      observer.next(random);
    });

    console.log('Subscribing to cold observable twice:');
    cold$.subscribe(value => console.log('Subscriber 1:', value));
    cold$.subscribe(value => console.log('Subscriber 2:', value));
  }

  demoHot(): void {
    // Hot: Shared producer
    const subject = new Subject<number>();
    const random = Math.random();
    
    console.log('Hot producer created once:', random);
    
    subject.subscribe((value: number) => console.log('Subscriber 1:', value));
    subject.subscribe((value: number) => console.log('Subscriber 2:', value));
    
    subject.next(random);
    subject.next(random);
  }
}
