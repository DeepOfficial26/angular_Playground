import { Observable, Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { DestroyRef, inject } from '@angular/core';

/**
 * Utility functions for RxJS patterns commonly used in interviews
 */

/**
 * Creates a destroy subject that completes when component is destroyed
 * Use with takeUntil pattern for cleanup
 */
export function createDestroySubject(): Subject<void> {
  const destroy$ = new Subject<void>();
  const destroyRef = inject(DestroyRef);
  
  destroyRef.onDestroy(() => {
    destroy$.next();
    destroy$.complete();
  });
  
  return destroy$;
}

/**
 * Operator to take until component is destroyed
 * Usage: source$.pipe(takeUntilDestroyed())
 */
export function takeUntilDestroyed<T>() {
  const destroy$ = createDestroySubject();
  return takeUntil<T>(destroy$);
}

/**
 * Logs observable emissions with timestamp
 * Useful for debugging and interview demos
 */
export function logWithTimestamp<T>(label: string) {
  return (source: Observable<T>) => {
    return new Observable<T>(observer => {
      return source.subscribe({
        next: (value) => {
          const timestamp = new Date().toISOString();
          console.log(`[${timestamp}] ${label}:`, value);
          observer.next(value);
        },
        error: (err) => observer.error(err),
        complete: () => observer.complete()
      });
    });
  };
}
