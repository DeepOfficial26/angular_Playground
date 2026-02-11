import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject, of, delay } from 'rxjs';
import { debounceTime, distinctUntilChanged, switchMap, tap, catchError } from 'rxjs/operators';
import { PlaygroundLayoutComponent } from '../../../shared/components/playground-layout/playground-layout.component';

@Component({
  selector: 'app-debounced-search',
  standalone: true,
  imports: [CommonModule, PlaygroundLayoutComponent],
  template: `
    <app-playground-layout
      [title]="'Machine Coding: Debounced Search'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Search Implementation</h3>
        <input 
          type="text" 
          class="input" 
          placeholder="Search..."
          [value]="searchTerm()"
          (input)="onSearch($event)">
        
        @if (isLoading()) {
          <p class="loading">Loading...</p>
        }
        
        @if (error()) {
          <p class="error">Error: {{ error() }}</p>
        }
        
        @if (results().length > 0) {
          <div class="results">
            <h4>Results ({{ results().length }})</h4>
            @for (result of results(); track result.id) {
              <div class="result-item">{{ result.name }}</div>
            }
          </div>
        }
        
        @if (searchTerm() && !isLoading() && results().length === 0) {
          <p class="no-results">No results found</p>
        }
      </div>

      <div class="card">
        <h3>Key Features</h3>
        <ul>
          <li>✅ Debounce (500ms)</li>
          <li>✅ switchMap cancellation</li>
          <li>✅ Loading state</li>
          <li>✅ Error handling</li>
          <li>✅ Distinct until changed</li>
        </ul>
      </div>
    </app-playground-layout>
  `,
  styles: [`
    .results {
      margin-top: 15px;
    }

    .result-item {
      padding: 10px;
      background: #f0f0f0;
      margin: 5px 0;
      border-radius: 4px;
    }

    .loading {
      color: #007bff;
      font-weight: bold;
    }

    .error {
      color: #dc3545;
    }

    .no-results {
      color: #6c757d;
      font-style: italic;
    }
  `]
})
export class DebouncedSearchComponent {
  explanation = `
    Debounced Search - Machine Coding Scenario:
    Requirements:
    1. Input field for search
    2. Debounce user input (500ms)
    3. Cancel previous requests when new search starts
    4. Show loading state
    5. Handle errors
    6. Display results
    
    Key RxJS operators:
    - debounceTime: Wait for user to stop typing
    - distinctUntilChanged: Skip duplicate searches
    - switchMap: Cancel previous request
    - catchError: Handle API errors
  `;

  codeExample = `
// Debounced search pattern
private searchSubject = new Subject<string>();

this.searchSubject.pipe(
  debounceTime(500),
  distinctUntilChanged(),
  tap(() => this.isLoading.set(true)),
  switchMap(query => 
    this.searchAPI(query).pipe(
      catchError(err => {
        this.error.set(err.message);
        return of([]);
      })
    )
  ),
  tap(() => this.isLoading.set(false))
).subscribe(results => {
  this.results.set(results);
});

onSearch(event: Event): void {
  const query = (event.target as HTMLInputElement).value;
  this.searchSubject.next(query);
}
  `;

  searchTerm = signal('');
  results = signal<Array<{ id: number; name: string }>>([]);
  isLoading = signal(false);
  error = signal<string | null>(null);
  
  private searchSubject = new Subject<string>();

  constructor() {
    this.searchSubject.pipe(
      debounceTime(500),
      distinctUntilChanged(),
      tap(() => {
        this.isLoading.set(true);
        this.error.set(null);
      }),
      switchMap(query => {
        if (!query.trim()) {
          return of([]);
        }
        return this.mockSearchAPI(query).pipe(
          catchError(err => {
            this.error.set(err.message);
            return of([]);
          })
        );
      }),
      tap(() => this.isLoading.set(false))
    ).subscribe(results => {
      this.results.set(results);
    });
  }

  onSearch(event: Event): void {
    const query = (event.target as HTMLInputElement).value;
    this.searchTerm.set(query);
    this.searchSubject.next(query);
  }

  private mockSearchAPI(query: string) {
    // Simulate API call
    const mockResults = [
      { id: 1, name: `${query} Result 1` },
      { id: 2, name: `${query} Result 2` },
      { id: 3, name: `${query} Result 3` }
    ];
    
    return of(mockResults).pipe(
      delay(Math.random() * 1000 + 500) // Simulate network delay
    );
  }
}
