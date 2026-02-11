import { Component, ChangeDetectionStrategy, ChangeDetectorRef, signal, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';
import { interval } from 'rxjs';
import { PlaygroundLayoutComponent } from '../../shared/components/playground-layout/playground-layout.component';
import { OnPushDemoComponent } from './onpush-demo.component';

@Component({
  selector: 'app-change-detection',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent, OnPushDemoComponent],
  template: `
    <app-playground-layout
      [title]="'Change Detection'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Default Change Detection</h3>
        <p>Counter: {{ defaultCounter }}</p>
        <p>Timestamp: {{ defaultTimestamp }}</p>
        <button class="btn btn-primary" (click)="incrementDefault()">Increment</button>
        <button class="btn btn-primary" (click)="startDefaultTimer()">Start Timer</button>
      </div>

      <div class="card">
        <h3>OnPush Change Detection</h3>
        <app-onpush-demo [data]="onPushData" [signalData]="signalData()"></app-onpush-demo>
        <button class="btn btn-primary" (click)="updateOnPush()">Update (Reference)</button>
        <button class="btn btn-primary" (click)="updateOnPushMutate()">Mutate (Won't Update)</button>
        <button class="btn btn-primary" (click)="updateSignal()">Update Signal</button>
      </div>

      <div class="card">
        <h3>Manual Change Detection</h3>
        <p>Manual Counter: {{ manualCounter }}</p>
        <button class="btn btn-primary" (click)="incrementManual()">Increment (No CD)</button>
        <button class="btn btn-primary" (click)="detectChanges()">detectChanges()</button>
        <button class="btn btn-primary" (click)="markForCheck()">markForCheck()</button>
      </div>

      <div class="card">
        <h3>Signals Impact</h3>
        <p>Signal Value: {{ signalCounter() }}</p>
        <button class="btn btn-primary" (click)="incrementSignal()">Increment Signal</button>
        <p>Signals trigger change detection automatically</p>
      </div>
    </app-playground-layout>
  `
})
export class ChangeDetectionComponent {
  explanation = `
    Change Detection Strategies:
    - Default: Checks all components on every event
    - OnPush: Only checks when @Input reference changes or events occur
    - Manual: detectChanges() or markForCheck()
    - Signals: Automatically trigger change detection
    
    Interview focus: When to use OnPush, performance implications, signals
  `;

  codeExample = `
// Default Change Detection
@Component({
  changeDetection: ChangeDetectionStrategy.Default
})

// OnPush Change Detection
@Component({
  changeDetection: ChangeDetectionStrategy.OnPush
})
// Only updates when:
// - @Input reference changes
// - Event from component
// - Async pipe
// - markForCheck() called

// Manual Change Detection
constructor(private cdr: ChangeDetectorRef) {}

this.cdr.detectChanges(); // Immediate check
this.cdr.markForCheck(); // Mark for next cycle

// Signals (automatic)
const count = signal(0);
count.set(1); // Triggers change detection
  `;

  defaultCounter = 0;
  defaultTimestamp = new Date().toISOString();
  onPushData = { value: 0 };
  signalData = signal({ value: 0 });
  manualCounter = 0;
  signalCounter = signal(0);
  private timerSubscription?: any;

  constructor(private cdr: ChangeDetectorRef) {}

  incrementDefault(): void {
    this.defaultCounter++;
    this.defaultTimestamp = new Date().toISOString();
  }

  startDefaultTimer(): void {
    if (this.timerSubscription) {
      clearInterval(this.timerSubscription);
    }
    this.timerSubscription = setInterval(() => {
      this.defaultCounter++;
      this.defaultTimestamp = new Date().toISOString();
    }, 1000);
  }

  updateOnPush(): void {
    // New reference - OnPush will detect
    this.onPushData = { value: this.onPushData.value + 1 };
  }

  updateOnPushMutate(): void {
    // Mutation - OnPush won't detect
    this.onPushData.value++;
    console.log('Mutated but OnPush component won\'t update');
  }

  updateSignal(): void {
    this.signalData.update(data => ({ value: data.value + 1 }));
  }

  incrementManual(): void {
    this.manualCounter++;
    console.log('Counter updated but UI not refreshed');
  }

  detectChanges(): void {
    this.cdr.detectChanges();
    console.log('Change detection triggered manually');
  }

  markForCheck(): void {
    this.cdr.markForCheck();
    console.log('Marked for check in next cycle');
  }

  incrementSignal(): void {
    this.signalCounter.update(v => v + 1);
  }
}
