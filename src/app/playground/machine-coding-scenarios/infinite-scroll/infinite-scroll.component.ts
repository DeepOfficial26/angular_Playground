import { Component, HostListener, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, of, EMPTY } from 'rxjs';
import { concatMap, scan, tap, catchError, delay, distinctUntilChanged } from 'rxjs/operators';
import { PlaygroundLayoutComponent } from '../../../shared/components/playground-layout/playground-layout.component';

@Component({
  selector: 'app-infinite-scroll',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent],
  template: `
    <app-playground-layout
      [title]="'Machine Coding: Infinite Scroll'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Infinite Scroll List</h3>
        <p>Scroll to bottom to load more</p>
        <p>Loaded: {{ items().length }} items</p>
        <p>Page: {{ currentPage() }}</p>
        
        @if (isLoading()) {
          <p class="loading">Loading more...</p>
        }
        
        @if (hasMore()) {
          <div class="items-container">
            @for (item of items(); track item.id) {
              <div class="item">{{ item.id }}: {{ item.content }}</div>
            }
          </div>
        } @else {
          <p class="end">No more items to load</p>
        }
        
        @if (error()) {
          <p class="error">Error: {{ error() }}</p>
          <button class="btn btn-primary" (click)="retry()">Retry</button>
        }
      </div>

      <div class="card">
        <h3>Key Features</h3>
        <ul>
          <li>✅ Scroll detection</li>
          <li>✅ Pagination</li>
          <li>✅ concatMap (sequential loading)</li>
          <li>✅ Loading state</li>
          <li>✅ Error handling & retry</li>
        </ul>
      </div>
    </app-playground-layout>
  `,
  styles: [`
    .items-container {
      max-height: 400px;
      overflow-y: auto;
      border: 1px solid #ddd;
      padding: 10px;
      margin: 10px 0;
    }

    .item {
      padding: 10px;
      margin: 5px 0;
      background: #f8f9fa;
      border-radius: 4px;
    }

    .loading {
      color: #007bff;
      font-weight: bold;
    }

    .error {
      color: #dc3545;
    }

    .end {
      color: #6c757d;
      font-style: italic;
    }
  `]
})
export class InfiniteScrollComponent {
  explanation = `
    Infinite Scroll - Machine Coding Scenario:
    Requirements:
    1. Detect scroll to bottom
    2. Load next page of data
    3. Append to existing list
    4. Prevent duplicate loads
    5. Handle loading and errors
    
    Key RxJS operators:
    - concatMap: Sequential page loading (prevents race conditions)
    - scan: Accumulate items across pages
    - distinctUntilChanged: Prevent duplicate page loads
  `;

  codeExample = `
// Infinite scroll pattern
private loadMore$ = new Subject<void>();

this.loadMore$.pipe(
  distinctUntilChanged(),
  concatMap(() => {
    if (this.isLoading() || !this.hasMore()) {
      return EMPTY;
    }
    return this.loadPage(this.currentPage() + 1);
  }),
  scan((acc, page) => [...acc, ...page], [] as Item[])
).subscribe(items => {
  this.items.set(items);
});

@HostListener('window:scroll', ['$event'])
onScroll(): void {
  if (this.isNearBottom()) {
    this.loadMore$.next();
  }
}
  `;

  items = signal<Array<{ id: number; content: string }>>([]);
  currentPage = signal(0);
  isLoading = signal(false);
  hasMore = signal(true);
  error = signal<string | null>(null);
  
  private loadMore$ = new Subject<void>();
  private readonly itemsPerPage = 10;

  constructor() {
    // Initial load
    this.loadPage(1).subscribe(items => {
      this.items.set(items);
    });

    // Infinite scroll
    this.loadMore$.pipe(
      concatMap(() => {
        if (this.isLoading() || !this.hasMore()) {
          return EMPTY;
        }
        return this.loadPage(this.currentPage() + 1);
      })
    ).subscribe();
  }

  @HostListener('window:scroll')
  onScroll(): void {
    if (this.isNearBottom() && !this.isLoading() && this.hasMore()) {
      this.loadMore$.next();
    }
  }

  private isNearBottom(): boolean {
    const threshold = 200;
    const position = window.scrollY + window.innerHeight;
    const height = document.documentElement.scrollHeight;
    return position >= height - threshold;
  }

  private loadPage(page: number) {
    this.isLoading.set(true);
    this.error.set(null);
    this.currentPage.set(page);

    return this.mockLoadPage(page).pipe(
      tap(items => {
        if (items.length < this.itemsPerPage) {
          this.hasMore.set(false);
        }
        this.items.update(current => [...current, ...items]);
        this.isLoading.set(false);
      }),
      catchError(err => {
        this.error.set(err.message);
        this.isLoading.set(false);
        return of([]);
      })
    );
  }

  private mockLoadPage(page: number) {
    const startId = (page - 1) * this.itemsPerPage + 1;
    const items = Array.from({ length: this.itemsPerPage }, (_, i) => ({
      id: startId + i,
      content: `Item ${startId + i} from page ${page}`
    }));

    // Simulate network delay
    return of(items).pipe(
      delay(1000)
    );
  }

  retry(): void {
    this.error.set(null);
    this.loadMore$.next();
  }
}
