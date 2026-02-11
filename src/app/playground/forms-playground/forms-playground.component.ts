import { Component, signal, computed } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormBuilder, FormGroup, FormArray, Validators } from '@angular/forms';
import { PlaygroundLayoutComponent } from '../../shared/components/playground-layout/playground-layout.component';
import { CustomToggleComponent } from '../../shared/components/custom-toggle/custom-toggle.component';

@Component({
  selector: 'app-forms-playground',
  standalone: true,
  imports: [CommonModule, FormsModule, ReactiveFormsModule, PlaygroundLayoutComponent, CustomToggleComponent],
  template: `
    <app-playground-layout
      [title]="'Angular Forms'"
      [explanation]="explanation"
      [codeExample]="codeExample"
      #layout>
      
      <div class="card">
        <h3>Template-Driven Forms</h3>
        <form #templateForm="ngForm" (ngSubmit)="onTemplateSubmit(templateForm)">
          <input name="name" ngModel required #name="ngModel" class="input" placeholder="Name">
          <input name="email" ngModel type="email" #email="ngModel" class="input" placeholder="Email">
          <button type="submit" class="btn btn-primary">Submit</button>
          <p>Valid: {{ templateForm.valid }}</p>
          <p>Value: {{ templateForm.value | json }}</p>
        </form>
      </div>

      <div class="card">
        <h3>Reactive Forms</h3>
        <form [formGroup]="reactiveForm" (ngSubmit)="onReactiveSubmit()">
          <input formControlName="name" class="input" placeholder="Name">
          <input formControlName="email" class="input" placeholder="Email">
          <button type="submit" [disabled]="!reactiveForm.valid" class="btn btn-primary">Submit</button>
          <p>Valid: {{ reactiveForm.valid }}</p>
          <p>Value: {{ reactiveForm.value | json }}</p>
        </form>
      </div>

      <div class="card">
        <h3>FormArray</h3>
        <form [formGroup]="arrayForm">
          <div formArrayName="items">
            @for (item of items.controls; track $index) {
              <div [formGroupName]="$index">
                <input formControlName="value" class="input" placeholder="Item {{ $index + 1 }}">
                <button type="button" class="btn btn-secondary" (click)="removeItem($index)">Remove</button>
              </div>
            }
          </div>
          <button type="button" class="btn btn-primary" (click)="addItem()">Add Item</button>
          <p>Items: {{ arrayForm.value | json }}</p>
        </form>
      </div>

      <div class="card">
        <h3>Signals + Forms</h3>
        <input [value]="signalValue()" (input)="updateSignal($event)" class="input" placeholder="Signal input">
        <p>Signal Value: {{ signalValue() }}</p>
        <p>Computed: {{ computedValue() }}</p>
      </div>

      <div class="card">
        <h3>Custom ControlValueAccessor</h3>
        <form [formGroup]="reactiveForm">
          <app-custom-toggle 
            formControlName="toggle"
            [label]="'Enable notifications'">
          </app-custom-toggle>
          <p>Toggle Value: {{ reactiveForm.get('toggle')?.value }}</p>
        </form>
        <p class="explanation-text">
          Custom ControlValueAccessor allows custom components to integrate with Angular forms.
          Implement writeValue, registerOnChange, registerOnTouched, and setDisabledState.
        </p>
      </div>
    </app-playground-layout>
  `
})
export class FormsPlaygroundComponent {
  explanation = `
    Angular Forms:
    - Template-driven: ngModel, ngForm
    - Reactive: FormBuilder, FormGroup, FormControl
    - FormArray: Dynamic form arrays
    - Validators: Built-in and custom
    - Signals integration: Reactive forms with signals
    - Custom ControlValueAccessor: Custom form controls
    
    Interview focus: When to use template vs reactive, validation, FormArray, ControlValueAccessor
  `;

  codeExample = `
// Template-driven
<form #form="ngForm">
  <input name="name" ngModel required>
</form>

// Reactive
const form = this.fb.group({
  name: ['', Validators.required],
  email: ['', [Validators.required, Validators.email]]
});

// FormArray
const items = this.fb.array([
  this.fb.group({ value: '' })
]);

// Signals
const value = signal('');
const computed = computed(() => value().toUpperCase());

// Custom ControlValueAccessor
@Component({...})
export class CustomToggleComponent implements ControlValueAccessor {
  writeValue(value: boolean): void { }
  registerOnChange(fn: (value: boolean) => void): void { }
  registerOnTouched(fn: () => void): void { }
  setDisabledState(isDisabled: boolean): void { }
}
  `;

  reactiveForm: FormGroup;
  arrayForm: FormGroup;
  signalValue = signal('');
  computedValue = computed(() => this.signalValue().toUpperCase());

  constructor(private fb: FormBuilder) {
    this.reactiveForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      toggle: [false]
    });

    this.arrayForm = this.fb.group({
      items: this.fb.array([
        this.fb.group({ value: '' })
      ])
    });
  }

  get items(): FormArray {
    return this.arrayForm.get('items') as FormArray;
  }

  onTemplateSubmit(form: any): void {
    console.log('Template form submitted:', form.value);
  }

  onReactiveSubmit(): void {
    console.log('Reactive form submitted:', this.reactiveForm.value);
  }

  addItem(): void {
    this.items.push(this.fb.group({ value: '' }));
  }

  removeItem(index: number): void {
    this.items.removeAt(index);
  }

  updateSignal(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.signalValue.set(value);
  }
}
