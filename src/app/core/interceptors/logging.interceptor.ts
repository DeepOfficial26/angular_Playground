import { HttpInterceptorFn } from '@angular/common/http';
import { tap } from 'rxjs/operators';

/**
 * Logging interceptor - demonstrates:
 * - How interceptors work
 * - Request/response transformation
 * - Error handling in interceptors
 */
export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const startTime = Date.now();
  
  console.log(`[HTTP Request] ${req.method} ${req.url}`);
  
  return next(req).pipe(
    tap({
      next: (response) => {
        const duration = Date.now() - startTime;
        console.log(`[HTTP Response] ${req.method} ${req.url} - ${duration}ms`);
      },
      error: (error) => {
        const duration = Date.now() - startTime;
        console.error(`[HTTP Error] ${req.method} ${req.url} - ${duration}ms`, error);
      }
    })
  );
};
