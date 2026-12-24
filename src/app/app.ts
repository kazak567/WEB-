import { Component } from '@angular/core';

/** Корневой компонент: только место для страниц */
@Component({
  selector: 'app-root',
  standalone: false,
  template: '<router-outlet />',
})
export class App {}
