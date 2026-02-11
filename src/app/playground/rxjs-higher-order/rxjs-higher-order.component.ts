import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Observable, of, interval, Subject } from 'rxjs';
import { switchMap, mergeMap, concatMap, exhaustMap, map, take } from 'rxjs/operators';
import { PlaygroundLayoutComponent } from '../../shared/components/playground-layout/playground-layout.component';

@Component({
  selector: 'app-rxjs-higher-order',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent],
  template: `
    <app-playground-layout
      [title]="'Higher-Order Observables'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Flattening Strategies</h3>
        <p>Observable&lt;Observable&lt;T&gt;&gt; → Observable&lt;T&gt;</p>
        <button class="btn btn-primary" (click)="demoSwitchMap()">switchMap (Cancel)</button>
        <button class="btn btn-primary" (click)="demoMergeMap()">mergeMap (Parallel)</button>
        <button class="btn btn-primary" (click)="demoConcatMap()">concatMap (Sequential)</button>
        <button class="btn btn-primary" (click)="demoExhaustMap()">exhaustMap (Ignore)</button>
      </div>

      <div class="card">
        <h3>Nested Observable Demo</h3>
        <button class="btn btn-primary" (click)="demoNestedObservable()">Create Nested Observable</button>
        <p>Check console to see flattening behavior</p>
      </div>
    </app-playground-layout>
  `
})
export class RxjsHigherOrderComponent {
  explanation = `
    Higher-Order Observables: Observable&lt;Observable&lt;T&gt;&gt;
    
    Flattening strategies:
    - switchMap: Cancels previous inner observable when new outer value arrives
    - mergeMap: Subscribes to all inner observables in parallel
    - concatMap: Subscribes to inner observables sequentially
    - exhaustMap: Ignores new outer values while inner observable is active
    
    Interview focus: When to use each operator based on cancellation needs
  `;

  codeExample = `
// Higher-order observable
const outer$ = of(1, 2, 3);
const inner$ = (value: number) => of(\`Result \${value}\`);

// switchMap: Cancels previous
outer$.pipe(
  switchMap(value => inner$(value))
);

// mergeMap: Parallel
outer$.pipe(
  mergeMap(value => inner$(value))
);

// concatMap: Sequential
outer$.pipe(
  concatMap(value => inner$(value))
);

// exhaustMap: Ignore while busy
outer$.pipe(
  exhaustMap(value => inner$(value))
);
  `;

  demoSwitchMap(): void {
    console.log('=== switchMap Demo ===');
    const outer$ = interval(1000).pipe(take(3));
    
    outer$.pipe(
      switchMap(value => {
        console.log(`switchMap: Outer value ${value}, starting inner`);
        return interval(500).pipe(take(3));
      })
    ).subscribe(value => {
      console.log('switchMap result:', value);
    });
  }

  demoMergeMap(): void {
    console.log('=== mergeMap Demo ===');
    const outer$ = of(1, 2, 3);
    
    outer$.pipe(
      mergeMap(value => {
        console.log(`mergeMap: Processing ${value}`);
        return of(`Result ${value}`);
      })
    ).subscribe(value => {
      console.log('mergeMap result:', value);
    });
  }

  demoConcatMap(): void {
    console.log('=== concatMap Demo ===');
    const outer$ = of(1, 2, 3);
    
    outer$.pipe(
      concatMap(value => {
        console.log(`concatMap: Processing ${value}`);
        return new Promise(resolve => setTimeout(() => resolve(`Result ${value}`), 1000));
      })
    ).subscribe(value => {
      console.log('concatMap result:', value);
    });
  }

  demoExhaustMap(): void {
    console.log('=== exhaustMap Demo ===');
    const outer$ = new Subject<number>();
    
    outer$.pipe(
      exhaustMap(value => {
        console.log(`exhaustMap: Processing ${value}`);
        return new Promise(resolve => setTimeout(() => resolve(`Result ${value}`), 2000));
      })
    ).subscribe(value => {
      console.log('exhaustMap result:', value);
    });

    outer$.next(1);
    setTimeout(() => outer$.next(2), 500); // Ignored
    setTimeout(() => outer$.next(3), 1000); // Ignored
    setTimeout(() => outer$.next(4), 2500); // Processed
  }

  demoNestedObservable(): void {
    console.log('=== Nested Observable ===');
    
    // Creating Observable<Observable<number>>
    const nested$ = of(1, 2, 3).pipe(
      map(value => of(value * 10, value * 20))
    );

    console.log('Without flattening (nested):');
    nested$.subscribe(inner$ => {
      console.log('Received inner observable');
      inner$.subscribe(value => console.log('Inner value:', value));
    });

    console.log('\nWith switchMap (flattened):');
    of(1, 2, 3).pipe(
      switchMap(value => of(value * 10, value * 20))
    ).subscribe(value => {
      console.log('Flattened value:', value);
    });
  }
}
