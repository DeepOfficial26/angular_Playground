import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, BehaviorSubject, ReplaySubject, AsyncSubject } from 'rxjs';
import { PlaygroundLayoutComponent } from '../../shared/components/playground-layout/playground-layout.component';

@Component({
  selector: 'app-rxjs-subjects',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent],
  template: `
    <app-playground-layout
      [title]="'RxJS Subjects'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Subject</h3>
        <p>No initial value, no replay</p>
        <button class="btn btn-primary" (click)="demoSubject()">Demo Subject</button>
      </div>

      <div class="card">
        <h3>BehaviorSubject</h3>
        <p>Has initial value, replays last value</p>
        <button class="btn btn-primary" (click)="demoBehaviorSubject()">Demo BehaviorSubject</button>
      </div>

      <div class="card">
        <h3>ReplaySubject</h3>
        <p>Replays N previous values</p>
        <button class="btn btn-primary" (click)="demoReplaySubject()">Demo ReplaySubject</button>
      </div>

      <div class="card">
        <h3>AsyncSubject</h3>
        <p>Emits only the last value on completion</p>
        <button class="btn btn-primary" (click)="demoAsyncSubject()">Demo AsyncSubject</button>
      </div>

      <div class="card">
        <h3>Real-world: Event Bus</h3>
        <button class="btn btn-primary" (click)="emitEvent('user-login')">Emit Login</button>
        <button class="btn btn-primary" (click)="emitEvent('user-logout')">Emit Logout</button>
        <button class="btn btn-primary" (click)="emitEvent('data-updated')">Emit Data Update</button>
        <p>Check console for event bus emissions</p>
      </div>
    </app-playground-layout>
  `
})
export class RxjsSubjectsComponent {
  explanation = `
    Subjects are both Observable and Observer:
    - Subject: No initial value, no replay
    - BehaviorSubject: Has initial value, replays last value to new subscribers
    - ReplaySubject: Replays N previous values to new subscribers
    - AsyncSubject: Emits only the last value when completed
    
    Use cases:
    - Event bus (Subject)
    - State management (BehaviorSubject)
    - Caching with replay (ReplaySubject)
  `;

  codeExample = `
// Subject
const subject = new Subject();
subject.subscribe(v => console.log(v));
subject.next(1); // Emits 1

// BehaviorSubject
const behavior = new BehaviorSubject('initial');
behavior.subscribe(v => console.log(v)); // Immediately emits 'initial'
behavior.next('new'); // Emits 'new'

// ReplaySubject
const replay = new ReplaySubject(2);
replay.next(1);
replay.next(2);
replay.next(3);
replay.subscribe(v => console.log(v)); // Emits 2, 3

// AsyncSubject
const async = new AsyncSubject();
async.next(1);
async.next(2);
async.subscribe(v => console.log(v)); // Nothing yet
async.complete(); // Now emits 2
  `;

  private eventBus = new Subject<string>();

  constructor() {
    // Event bus subscriber
    this.eventBus.subscribe(event => {
      console.log('[Event Bus] Event received:', event);
    });
  }

  demoSubject(): void {
    const subject = new Subject<number>();
    
    console.log('Subject: Subscribing before values');
    subject.subscribe(v => console.log('Subscriber 1:', v));
    
    subject.next(1);
    subject.next(2);
    
    console.log('Subject: Subscribing after values');
    subject.subscribe(v => console.log('Subscriber 2:', v)); // Won't receive 1, 2
    
    subject.next(3); // Both receive 3
  }

  demoBehaviorSubject(): void {
    const behavior = new BehaviorSubject<number>(0);
    
    console.log('BehaviorSubject: Initial value is 0');
    behavior.subscribe(v => console.log('Subscriber 1:', v)); // Receives 0
    
    behavior.next(1);
    behavior.next(2);
    
    console.log('BehaviorSubject: New subscriber gets last value');
    behavior.subscribe(v => console.log('Subscriber 2:', v)); // Receives 2
    
    behavior.next(3); // Both receive 3
  }

  demoReplaySubject(): void {
    const replay = new ReplaySubject<number>(2);
    
    replay.next(1);
    replay.next(2);
    replay.next(3);
    
    console.log('ReplaySubject: New subscriber gets last 2 values');
    replay.subscribe(v => console.log('Subscriber:', v)); // Receives 2, 3
    
    replay.next(4); // Receives 4
  }

  demoAsyncSubject(): void {
    const async = new AsyncSubject<number>();
    
    async.next(1);
    async.next(2);
    async.next(3);
    
    console.log('AsyncSubject: Subscribing before completion');
    async.subscribe(v => console.log('Subscriber:', v)); // Nothing yet
    
    console.log('AsyncSubject: Completing...');
    async.complete(); // Now emits 3
  }

  emitEvent(event: string): void {
    this.eventBus.next(event);
  }
}
