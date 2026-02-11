import { ErrorHandler, inject } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';

/**
 * Global error handler for interview discussion:
 * - How to handle errors globally
 * - When to use vs component-level handling
 * - Integration with logging services
 */
export class GlobalErrorHandler implements ErrorHandler {
  handleError(error: Error | HttpErrorResponse): void {
    if (error instanceof HttpErrorResponse) {
      // HTTP Error
      console.error('HTTP Error:', error);
    } else {
      // Client Error
      console.error('Client Error:', error);
    }
    
    // In production: send to logging service
    // this.loggingService.logError(error);
  }
}
