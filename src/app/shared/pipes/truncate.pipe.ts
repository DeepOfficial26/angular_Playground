import { Pipe, PipeTransform } from '@angular/core';

/**
 * Truncate pipe - demonstrates:
 * - Custom pipe creation
 * - Pipe parameters
 * - Pure vs impure pipes
 */
@Pipe({
  name: 'truncate',
  standalone: true
})
export class TruncatePipe implements PipeTransform {
  transform(value: string, limit: number = 20, trail: string = '...'): string {
    if (!value) return '';
    if (value.length <= limit) return value;
    return value.substring(0, limit) + trail;
  }
}
