import { Component, Self, SkipSelf, Host } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ComponentService } from './di-playground.component';

@Component({
  selector: 'app-di-hierarchy',
  standalone: true,
  imports: [CommonModule],
  providers: [ComponentService],
  template: `
    <div class="di-hierarchy">
      <p>Hierarchy Demo - Check Console</p>
    </div>
  `
})
export class DiHierarchyComponent {
  constructor(
    @Self() private selfService: ComponentService,
    @SkipSelf() private skipSelfService: ComponentService,
    @Host() private hostService: ComponentService
  ) {
    console.log('@Self service:', this.selfService);
    console.log('@SkipSelf service:', this.skipSelfService);
    console.log('@Host service:', this.hostService);
  }
}
