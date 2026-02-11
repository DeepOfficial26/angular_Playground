import { Component, signal, computed, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';
import { interval, BehaviorSubject } from 'rxjs';
import { take } from 'rxjs/operators';
import { PlaygroundLayoutComponent } from '../../shared/components/playground-layout/playground-layout.component';

@Component({
  selector: 'app-angular-signals',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent],
  template: `
    <app-playground-layout
      [title]="'Angular Signals'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Basic Signals</h3>
        <p>Count: {{ count() }}</p>
        <button class="btn btn-primary" (click)="increment()">Increment</button>
        <button class="btn btn-primary" (click)="decrement()">Decrement</button>
        <button class="btn btn-primary" (click)="reset()">Reset</button>
      </div>

      <div class="card">
        <h3>Computed Signals</h3>
        <p>Count: {{ count() }}</p>
        <p>Double: {{ doubleCount() }}</p>
        <p>Is Even: {{ isEven() }}</p>
      </div>

      <div class="card">
        <h3>Effects</h3>
        <p>Watch console for effect logs</p>
        <button class="btn btn-primary" (click)="triggerEffect()">Trigger Effect</button>
      </div>

      <div class="card">
        <h3>Signals vs BehaviorSubject</h3>
        <p>Signal value: {{ signalValue() }}</p>
        <p>Subject value: {{ subjectValue }}</p>
        <button class="btn btn-primary" (click)="updateBoth()">Update Both</button>
      </div>

      <div class="card">
        <h3>RxJS Interop</h3>
        <p>Observable to Signal: {{ observableSignal() }}</p>
        <p>Signal to Observable: Check console</p>
        <button class="btn btn-primary" (click)="demoInterop()">Demo Interop</button>
      </div>
    </app-playground-layout>
  `
})
export class AngularSignalsComponent {
  explanation = `
    Angular Signals (Angular 16+):
    - signal(): Writable signal for state
    - computed(): Derived signal (like computed property)
    - effect(): Side effects when signals change
    - RxJS Interop: toSignal() and toObservable()
    
    Benefits:
    - Fine-grained reactivity
    - Better performance (zoneless)
    - Simpler than RxJS for state
    - Automatic dependency tracking
  `;

  codeExample = `
// Basic signal
const count = signal(0);
count.set(10);
count.update(v => v + 1);

// Computed signal
const double = computed(() => count() * 2);

// Effect
effect(() => {
  console.log('Count changed:', count());
});

// RxJS Interop
const obs$ = interval(1000);
const sig = toSignal(obs$);

const sig2 = signal(0);
const obs2$ = toObservable(sig2);
  `;

  // Basic signals
  count = signal(0);
  
  // Computed signals
  doubleCount = computed(() => this.count() * 2);
  isEven = computed(() => this.count() % 2 === 0);
  
  // Effect
  private effectCount = 0;
  
  // Signals vs BehaviorSubject
  signalValue = signal('initial');
  subjectValue = 'initial';
  private subject = new BehaviorSubject<string>('initial');
  
  // RxJS Interop
  observableSignal = toSignal(interval(1000).pipe(take(10)));

  constructor() {
    // Effect example
    effect(() => {
      const current = this.count();
      this.effectCount++;
      console.log(`[Effect] Count changed to ${current} (effect run #${this.effectCount})`);
    });

    // Subject subscription
    this.subject.subscribe(value => {
      this.subjectValue = value;
    });
  }

  increment(): void {
    this.count.update(v => v + 1);
  }

  decrement(): void {
    this.count.update(v => v - 1);
  }

  reset(): void {
    this.count.set(0);
  }

  triggerEffect(): void {
    this.count.set(Math.floor(Math.random() * 100));
  }

  updateBoth(): void {
    const newValue = `updated-${Date.now()}`;
    this.signalValue.set(newValue);
    this.subject.next(newValue);
  }

  demoInterop(): void {
    console.log('=== RxJS Interop Demo ===');
    
    // Observable to Signal
    const obs$ = interval(500).pipe(take(5));
    const sig = toSignal(obs$, { initialValue: 0 });
    console.log('Observable to Signal:', sig());
    
    // Signal to Observable
    const sig2 = signal(0);
    const obs2$ = toObservable(sig2);
    obs2$.subscribe(value => console.log('Signal to Observable:', value));
    
    setTimeout(() => sig2.set(1), 1000);
    setTimeout(() => sig2.set(2), 2000);
  }
}
