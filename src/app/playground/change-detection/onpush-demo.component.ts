import { Component, ChangeDetectionStrategy, Input, OnChanges } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-onpush-demo',
  standalone: true,
  imports: [CommonModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <div class="onpush-demo">
      <p>OnPush Component</p>
      <p>Data Value: {{ data.value }}</p>
      <p>Signal Value: {{ signalData.value }}</p>
      <p>Last Update: {{ lastUpdate }}</p>
    </div>
  `,
  styles: [`
    .onpush-demo {
      padding: 15px;
      background: #f0f0f0;
      border-radius: 4px;
      margin: 10px 0;
    }
  `]
})
export class OnPushDemoComponent implements OnChanges {
  @Input() data: { value: number } = { value: 0 };
  @Input() signalData: { value: number } = { value: 0 };
  lastUpdate = new Date().toISOString();

  ngOnChanges(): void {
    this.lastUpdate = new Date().toISOString();
    console.log('OnPush: ngOnChanges triggered');
  }
}
