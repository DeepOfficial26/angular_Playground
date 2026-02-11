import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';

/**
 * Custom RxJS operator - demonstrates:
 * - Creating custom operators
 * - Operator composition
 * - Reusable RxJS patterns
 */
export function logOperator<T>(label: string) {
  return (source: Observable<T>) => {
    return source.pipe(
      tap({
        next: (value) => console.log(`[${label}] Next:`, value),
        error: (err) => console.error(`[${label}] Error:`, err),
        complete: () => console.log(`[${label}] Complete`)
      })
    );
  };
}
