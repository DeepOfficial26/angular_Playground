import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, of, interval, merge } from 'rxjs';
import { map, filter, tap, debounceTime, throttleTime, switchMap, mergeMap, concatMap, exhaustMap, take, takeUntil, first, shareReplay } from 'rxjs/operators';
import { PlaygroundLayoutComponent } from '../../shared/components/playground-layout/playground-layout.component';

@Component({
  selector: 'app-rxjs-operators',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent],
  template: `
    <app-playground-layout
      [title]="'RxJS Operators'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Transformation Operators</h3>
        <button class="btn btn-primary" (click)="demoMap()">map()</button>
        <button class="btn btn-primary" (click)="demoFilter()">filter()</button>
        <button class="btn btn-primary" (click)="demoTap()">tap()</button>
      </div>

      <div class="card">
        <h3>Time-based Operators</h3>
        <input type="text" class="input" placeholder="Type to see debounce..." 
               (input)="onInput($event)" style="margin-bottom: 10px;">
        <button class="btn btn-primary" (click)="demoDebounceTime()">debounceTime(500)</button>
        <button class="btn btn-primary" (click)="demoThrottleTime()">throttleTime(1000)</button>
      </div>

      <div class="card">
        <h3>Higher-Order Mapping</h3>
        <button class="btn btn-primary" (click)="demoSwitchMap()">switchMap()</button>
        <button class="btn btn-primary" (click)="demoMergeMap()">mergeMap()</button>
        <button class="btn btn-primary" (click)="demoConcatMap()">concatMap()</button>
        <button class="btn btn-primary" (click)="demoExhaustMap()">exhaustMap()</button>
      </div>

      <div class="card">
        <h3>Filtering Operators</h3>
        <button class="btn btn-primary" (click)="demoTake()">take(3)</button>
        <button class="btn btn-primary" (click)="demoFirst()">first()</button>
        <button class="btn btn-primary" (click)="demoTakeUntil()">takeUntil()</button>
      </div>

      <div class="card">
        <h3>Sharing Operators</h3>
        <button class="btn btn-primary" (click)="demoShareReplay()">shareReplay(1)</button>
      </div>
    </app-playground-layout>
  `
})
export class RxjsOperatorsComponent {
  explanation = `
    RxJS Operators are pure functions that transform observables:
    - Transformation: map, filter, tap
    - Time-based: debounceTime, throttleTime
    - Higher-order: switchMap (cancels previous), mergeMap (parallel), concatMap (sequential), exhaustMap (ignore while busy)
    - Filtering: take, first, takeUntil
    - Sharing: shareReplay (multicast with replay)
  `;

  codeExample = `
// Transformation
source$.pipe(
  map(x => x * 2),
  filter(x => x > 10),
  tap(x => console.log('Side effect:', x))
);

// Time-based
input$.pipe(debounceTime(500));
clicks$.pipe(throttleTime(1000));

// Higher-order
search$.pipe(switchMap(query => api.search(query)));
// switchMap: cancels previous, mergeMap: parallel, concatMap: sequential

// Filtering
source$.pipe(take(3));
source$.pipe(first());
source$.pipe(takeUntil(destroy$));

// Sharing
api$ = http.get('/data').pipe(shareReplay(1));
  `;

  private inputSubject = new Subject<string>();

  constructor() {
    this.inputSubject.pipe(
      debounceTime(500)
    ).subscribe(value => {
      console.log('Debounced input:', value);
    });
  }

  onInput(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.inputSubject.next(value);
  }

  demoMap(): void {
    of(1, 2, 3, 4, 5).pipe(
      map(x => x * 2)
    ).subscribe(value => {
      console.log('map() result:', value);
    });
  }

  demoFilter(): void {
    of(1, 2, 3, 4, 5, 6, 7, 8, 9, 10).pipe(
      filter(x => x % 2 === 0)
    ).subscribe(value => {
      console.log('filter() result:', value);
    });
  }

  demoTap(): void {
    of(1, 2, 3).pipe(
      tap(x => console.log('Before map:', x)),
      map(x => x * 2),
      tap(x => console.log('After map:', x))
    ).subscribe();
  }

  demoDebounceTime(): void {
    const clicks$ = new Subject<void>();
    
    clicks$.pipe(
      debounceTime(500)
    ).subscribe(() => {
      console.log('Debounced click!');
    });

    console.log('Clicking rapidly...');
    clicks$.next();
    clicks$.next();
    clicks$.next();
    setTimeout(() => clicks$.next(), 600);
  }

  demoThrottleTime(): void {
    const clicks$ = new Subject<void>();
    
    clicks$.pipe(
      throttleTime(1000)
    ).subscribe(() => {
      console.log('Throttled click!');
    });

    console.log('Clicking rapidly (throttled to 1 per second)...');
    clicks$.next();
    setTimeout(() => clicks$.next(), 500);
    setTimeout(() => clicks$.next(), 1200);
  }

  demoSwitchMap(): void {
    const source$ = new Subject<string>();
    
    source$.pipe(
      switchMap(query => {
        console.log('switchMap: Starting search for:', query);
        return of(`Results for ${query}`);
      })
    ).subscribe(result => {
      console.log('switchMap result:', result);
    });

    console.log('switchMap: Cancels previous if new value arrives');
    source$.next('query1');
    source$.next('query2'); // Cancels query1
    source$.next('query3'); // Cancels query2
  }

  demoMergeMap(): void {
    const source$ = new Subject<number>();
    
    source$.pipe(
      mergeMap(value => {
        console.log('mergeMap: Processing', value);
        return of(`Result ${value}`);
      })
    ).subscribe(result => {
      console.log('mergeMap result:', result);
    });

    console.log('mergeMap: Processes all in parallel');
    source$.next(1);
    source$.next(2);
    source$.next(3);
  }

  demoConcatMap(): void {
    const source$ = new Subject<number>();
    
    source$.pipe(
      concatMap(value => {
        console.log('concatMap: Processing', value);
        return of(`Result ${value}`);
      })
    ).subscribe(result => {
      console.log('concatMap result:', result);
    });

    console.log('concatMap: Processes sequentially');
    source$.next(1);
    source$.next(2);
    source$.next(3);
  }

  demoExhaustMap(): void {
    const source$ = new Subject<number>();
    
    source$.pipe(
      exhaustMap(value => {
        console.log('exhaustMap: Processing', value);
        return new Promise(resolve => setTimeout(() => resolve(`Result ${value}`), 1000));
      })
    ).subscribe(result => {
      console.log('exhaustMap result:', result);
    });

    console.log('exhaustMap: Ignores new values while processing');
    source$.next(1);
    source$.next(2); // Ignored
    source$.next(3); // Ignored
  }

  demoTake(): void {
    interval(500).pipe(
      take(3)
    ).subscribe(value => {
      console.log('take(3) result:', value);
    });
  }

  demoFirst(): void {
    of(1, 2, 3, 4, 5).pipe(
      first()
    ).subscribe(value => {
      console.log('first() result:', value);
    });
  }

  demoTakeUntil(): void {
    const source$ = interval(500);
    const stop$ = new Subject<void>();
    
    source$.pipe(
      takeUntil(stop$)
    ).subscribe(value => {
      console.log('takeUntil result:', value);
      if (value === 2) {
        stop$.next();
      }
    });
  }

  demoShareReplay(): void {
    const source$ = of('Shared data').pipe(
      tap(() => console.log('API called')),
      shareReplay(1)
    );

    console.log('shareReplay: Multiple subscriptions share the same execution');
    source$.subscribe(value => console.log('Subscriber 1:', value));
    source$.subscribe(value => console.log('Subscriber 2:', value));
    source$.subscribe(value => console.log('Subscriber 3:', value));
  }
}
