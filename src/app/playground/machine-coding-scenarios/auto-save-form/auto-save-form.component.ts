import { Component, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { of, throwError } from 'rxjs';
import { debounceTime, distinctUntilChanged, tap, switchMap, delay, catchError } from 'rxjs/operators';
import { PlaygroundLayoutComponent } from '../../../shared/components/playground-layout/playground-layout.component';

@Component({
  selector: 'app-auto-save-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, PlaygroundLayoutComponent],
  template: `
    <app-playground-layout
      [title]="'Machine Coding: Auto-Save Form'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Auto-Save Form</h3>
        <form [formGroup]="form">
          <input formControlName="title" class="input" placeholder="Title">
          <textarea formControlName="content" class="input" rows="5" placeholder="Content"></textarea>
        </form>
        
        @if (isSaving()) {
          <p class="saving">Saving...</p>
        }
        
        @if (lastSaved()) {
          <p class="saved">Last saved: {{ lastSaved() }}</p>
        }
        
        @if (saveError()) {
          <p class="error">Error: {{ saveError() }}</p>
          <button class="btn btn-primary" (click)="retrySave()">Retry</button>
        }
      </div>

      <div class="card">
        <h3>Key Features</h3>
        <ul>
          <li>✅ Auto-save on value changes</li>
          <li>✅ Debounce (2 seconds)</li>
          <li>✅ Distinct until changed</li>
          <li>✅ Save status indicator</li>
          <li>✅ Error handling & retry</li>
        </ul>
      </div>
    </app-playground-layout>
  `,
  styles: [`
    .input {
      margin-bottom: 10px;
    }

    .saving {
      color: #007bff;
      font-weight: bold;
    }

    .saved {
      color: #28a745;
    }

    .error {
      color: #dc3545;
    }
  `]
})
export class AutoSaveFormComponent {
  explanation = `
    Auto-Save Form - Machine Coding Scenario:
    Requirements:
    1. Auto-save form data as user types
    2. Debounce to avoid excessive saves
    3. Only save when value actually changed
    4. Show save status
    5. Handle errors and retry
    
    Key RxJS operators:
    - valueChanges: Observable of form value changes
    - debounceTime: Wait for user to stop typing
    - distinctUntilChanged: Skip if value unchanged
  `;

  codeExample = `
// Auto-save pattern
this.form.valueChanges.pipe(
  debounceTime(2000),
  distinctUntilChanged((prev, curr) => 
    JSON.stringify(prev) === JSON.stringify(curr)
  ),
  tap(() => this.isSaving.set(true)),
  switchMap(value => this.saveForm(value))
).subscribe({
  next: () => {
    this.isSaving.set(false);
    this.lastSaved.set(new Date().toISOString());
  },
  error: (err) => {
    this.isSaving.set(false);
    this.saveError.set(err.message);
  }
});
  `;

  form: FormGroup;
  isSaving = signal(false);
  lastSaved = signal<string | null>(null);
  saveError = signal<string | null>(null);
  private pendingValue: any = null;

  constructor(private fb: FormBuilder) {
    this.form = this.fb.group({
      title: [''],
      content: ['']
    });

    // Auto-save on value changes
    this.form.valueChanges.pipe(
      debounceTime(2000),
      distinctUntilChanged((prev, curr) => 
        JSON.stringify(prev) === JSON.stringify(curr)
      ),
      tap(value => {
        this.pendingValue = value;
        this.isSaving.set(true);
        this.saveError.set(null);
      })
    ).subscribe(value => {
      this.saveForm(value);
    });
  }

  private saveForm(value: any) {
    return this.mockSaveAPI(value).pipe(
      tap({
        next: () => {
          this.isSaving.set(false);
          this.lastSaved.set(new Date().toLocaleTimeString());
          this.saveError.set(null);
        },
        error: (err) => {
          this.isSaving.set(false);
          this.saveError.set(err.message);
        }
      })
    );
  }

  private mockSaveAPI(value: any) {
    // Simulate API call with random success/failure
    const shouldFail = Math.random() < 0.2; // 20% failure rate
    
    if (shouldFail) {
      return throwError(() => new Error('Network error')).pipe(
        delay(1000)
      );
    }
    
    return of(value).pipe(
      delay(1000),
      tap(() => console.log('Form saved:', value))
    );
  }

  retrySave(): void {
    if (this.pendingValue) {
      this.saveForm(this.pendingValue).subscribe();
    }
  }
}
