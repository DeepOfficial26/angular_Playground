import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponentService } from './di-playground.component';

@Component({
  selector: 'app-di-child',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="di-child">
      <p>Child Component</p>
      <p>Service: {{ service.name }}</p>
      <p>Same instance as parent (no provider)</p>
    </div>
  `,
  styles: [`
    .di-child {
      padding: 10px;
      background: #e8f4f8;
      border-radius: 4px;
      margin-top: 10px;
    }
  `]
})
export class DiChildComponent {
  service = inject(ComponentService);
}
