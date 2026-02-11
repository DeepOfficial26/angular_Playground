import { Component, forwardRef, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ControlValueAccessor, NG_VALUE_ACCESSOR, FormsModule } from '@angular/forms';

/**
 * Custom Toggle Component implementing ControlValueAccessor
 * Demonstrates:
 * - ControlValueAccessor interface
 * - Form integration
 * - writeValue, registerOnChange, registerOnTouched
 */
@Component({
  selector: 'app-custom-toggle',
  standalone: true,
  imports: [CommonModule, FormsModule],
  providers: [
    {
      provide: NG_VALUE_ACCESSOR,
      useExisting: forwardRef(() => CustomToggleComponent),
      multi: true
    }
  ],
  template: `
    <div class="toggle-container" [class.disabled]="isDisabled">
      <label class="toggle-label">
        <input
          type="checkbox"
          [checked]="value"
          [disabled]="isDisabled"
          (change)="onChange($event)"
          (blur)="onTouched()"
          class="toggle-input">
        <span class="toggle-slider"></span>
        <span class="toggle-text">{{ label }}</span>
      </label>
    </div>
  `,
  styles: [`
    .toggle-container {
      display: inline-block;
    }

    .toggle-label {
      display: flex;
      align-items: center;
      cursor: pointer;
      user-select: none;
    }

    .toggle-input {
      display: none;
    }

    .toggle-slider {
      position: relative;
      width: 50px;
      height: 24px;
      background-color: #ccc;
      border-radius: 24px;
      margin-right: 10px;
      transition: background-color 0.3s;
    }

    .toggle-slider::before {
      content: '';
      position: absolute;
      width: 18px;
      height: 18px;
      border-radius: 50%;
      background-color: white;
      top: 3px;
      left: 3px;
      transition: transform 0.3s;
    }

    .toggle-input:checked + .toggle-slider {
      background-color: #007bff;
    }

    .toggle-input:checked + .toggle-slider::before {
      transform: translateX(26px);
    }

    .toggle-container.disabled .toggle-label {
      cursor: not-allowed;
      opacity: 0.6;
    }

    .toggle-text {
      font-size: 14px;
    }
  `]
})
export class CustomToggleComponent implements ControlValueAccessor {
  value = false;
  @Input() label = 'Toggle';
  isDisabled = false;

  private onChangeCallback = (value: boolean) => {};
  private onTouchedCallback = () => {};

  // ControlValueAccessor implementation
  writeValue(value: boolean): void {
    this.value = value ?? false;
  }

  registerOnChange(fn: (value: boolean) => void): void {
    this.onChangeCallback = fn;
  }

  registerOnTouched(fn: () => void): void {
    this.onTouchedCallback = fn;
  }

  setDisabledState(isDisabled: boolean): void {
    this.isDisabled = isDisabled;
  }

  onChange(event: Event): void {
    const checked = (event.target as HTMLInputElement).checked;
    this.value = checked;
    this.onChangeCallback(checked);
  }

  onTouched(): void {
    this.onTouchedCallback();
  }
}
