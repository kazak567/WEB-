import { Component } from '@angular/core';

@Component({
  selector: 'app-system',
  standalone: false,
  template: `
    <app-header />
    <div class="layout">
      <app-sidebar />
      <main class="content"><router-outlet /></main>
    </div>
  `,
})
export class System {}
