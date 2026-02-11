import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { of, throwError, timer, forkJoin } from 'rxjs';
import { catchError, retry, retryWhen, delay, take, tap } from 'rxjs/operators';
import { PlaygroundLayoutComponent } from '../../shared/components/playground-layout/playground-layout.component';

@Component({
  selector: 'app-rxjs-error-handling',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent],
  template: `
    <app-playground-layout
      [title]="'RxJS Error Handling'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>catchError</h3>
        <button class="btn btn-primary" (click)="demoCatchError()">catchError with fallback</button>
        <button class="btn btn-primary" (click)="demoCatchErrorRethrow()">catchError and rethrow</button>
      </div>

      <div class="card">
        <h3>retry</h3>
        <button class="btn btn-primary" (click)="demoRetry()">retry(3)</button>
        <button class="btn btn-primary" (click)="demoRetryWhen()">retryWhen with delay</button>
      </div>

      <div class="card">
        <h3>Error Recovery Strategies</h3>
        <button class="btn btn-primary" (click)="demoFallbackValue()">Fallback Value</button>
        <button class="btn btn-primary" (click)="demoFallbackObservable()">Fallback Observable</button>
        <button class="btn btn-primary" (click)="demoErrorIsolation()">Error Isolation</button>
      </div>
    </app-playground-layout>
  `
})
export class RxjsErrorHandlingComponent {
  explanation = `
    RxJS Error Handling Patterns:
    - catchError: Handle errors and return fallback value or observable
    - retry: Retry failed observable N times
    - retryWhen: Retry with custom logic (delay, conditions)
    - Error isolation: Prevent one error from breaking entire stream
    
    Interview focus: Error handling strategies, when to retry vs catch
  `;

  codeExample = `
// catchError
source$.pipe(
  catchError(err => {
    console.error(err);
    return of('fallback value');
  })
);

// retry
source$.pipe(
  retry(3) // Retry 3 times
);

// retryWhen
source$.pipe(
  retryWhen(errors =>
    errors.pipe(
      delay(1000),
      take(3)
    )
  )
);

// Error isolation
forkJoin({
  data1: api1$.pipe(catchError(() => of(null))),
  data2: api2$.pipe(catchError(() => of(null)))
})
  `;

  demoCatchError(): void {
    console.log('=== catchError Demo ===');
    throwError(() => new Error('Something went wrong')).pipe(
      catchError(err => {
        console.log('Error caught:', err.message);
        return of('Fallback value');
      })
    ).subscribe({
      next: value => console.log('Received:', value),
      error: err => console.error('Should not reach here:', err)
    });
  }

  demoCatchErrorRethrow(): void {
    console.log('=== catchError Rethrow Demo ===');
    throwError(() => new Error('Original error')).pipe(
      catchError(err => {
        console.log('Logging error:', err.message);
        return throwError(() => new Error('Rethrown error'));
      })
    ).subscribe({
      next: value => console.log('Received:', value),
      error: err => console.error('Final error:', err.message)
    });
  }

  demoRetry(): void {
    console.log('=== retry Demo ===');
    let attempt = 0;
    
    throwError(() => {
      attempt++;
      console.log(`Attempt ${attempt}`);
      return new Error(`Attempt ${attempt} failed`);
    }).pipe(
      retry(3),
      catchError(err => {
        console.log('All retries exhausted:', err.message);
        return of('Final fallback');
      })
    ).subscribe({
      next: value => console.log('Success:', value),
      error: err => console.error('Error:', err)
    });
  }

  demoRetryWhen(): void {
    console.log('=== retryWhen Demo ===');
    let attempt = 0;
    
    throwError(() => {
      attempt++;
      return new Error(`Attempt ${attempt}`);
    }).pipe(
      retryWhen(errors =>
        errors.pipe(
          tap(err => console.log('Retrying after error:', err.message)),
          delay(1000),
          take(2)
        )
      ),
      catchError(err => {
        console.log('Retries exhausted');
        return of('Fallback after retries');
      })
    ).subscribe({
      next: value => console.log('Result:', value),
      error: err => console.error('Error:', err)
    });
  }

  demoFallbackValue(): void {
    console.log('=== Fallback Value Demo ===');
    throwError(() => new Error('API failed')).pipe(
      catchError(() => of({ data: 'default data' }))
    ).subscribe(value => {
      console.log('Received:', value);
    });
  }

  demoFallbackObservable(): void {
    console.log('=== Fallback Observable Demo ===');
    throwError(() => new Error('Primary source failed')).pipe(
      catchError(() => of('Data from backup source'))
    ).subscribe(value => {
      console.log('Received:', value);
    });
  }

  demoErrorIsolation(): void {
    console.log('=== Error Isolation Demo ===');
    
    forkJoin({
      source1: of('Data 1'),
      source2: throwError(() => new Error('Source 2 failed')),
      source3: of('Data 3')
    }).pipe(
      catchError(() => of({ source1: 'Data 1', source2: null, source3: 'Data 3' }))
    ).subscribe((result: any) => {
      console.log('Isolated result:', result);
    });
  }
}
