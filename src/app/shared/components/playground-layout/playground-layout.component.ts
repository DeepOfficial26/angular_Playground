import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';

/**
 * Reusable layout component for playground pages
 * Provides consistent structure: title, explanation, code, demo
 */
@Component({
  selector: 'app-playground-layout',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="playground-page">
      <h1>{{ title }}</h1>
      
      @if (explanation) {
        <div class="explanation">
          <h3>Concept Explanation</h3>
          <p>{{ explanation }}</p>
        </div>
      }
      
      @if (codeExample) {
        <div class="code-section">
          <h3>Code Example</h3>
          <pre class="code-block"><code>{{ codeExample }}</code></pre>
        </div>
      }
      
      <div class="demo-section">
        <h3>Interactive Demo</h3>
        <ng-content></ng-content>
      </div>
      
      @if (logs.length > 0) {
        <div class="log-section">
          <h3>Console Output</h3>
          <div class="log-output">
            @for (log of logs; track log.id) {
              <div class="log-entry" [class]="log.type">
                {{ log.message }}
              </div>
            }
          </div>
          <button class="btn btn-secondary" (click)="clearLogs()">Clear Logs</button>
        </div>
      }
    </div>
  `,
  styles: [`
    .playground-page {
      max-width: 1000px;
      margin: 0 auto;
    }

    .playground-page h1 {
      color: #2c3e50;
      margin-bottom: 20px;
      font-size: 32px;
    }

    .code-section, .demo-section, .log-section {
      margin: 30px 0;
    }

    .code-section h3, .demo-section h3, .log-section h3 {
      color: #34495e;
      margin-bottom: 15px;
      font-size: 20px;
    }
  `]
})
export class PlaygroundLayoutComponent {
  @Input() title = '';
  @Input() explanation = '';
  @Input() codeExample = '';
  
  logs: Array<{ id: number; message: string; type: string }> = [];
  private logId = 0;

  addLog(message: string, type: 'info' | 'success' | 'error' = 'info'): void {
    this.logs.push({
      id: this.logId++,
      message: `[${new Date().toLocaleTimeString()}] ${message}`,
      type
    });
  }

  clearLogs(): void {
    this.logs = [];
  }
}
