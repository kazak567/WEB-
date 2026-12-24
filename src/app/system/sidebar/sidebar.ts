import { Component } from '@angular/core';
import { AuthService } from '../../shared/services/auth.service';

@Component({ selector: 'app-sidebar', standalone: false, templateUrl: './sidebar.html' })
export class Sidebar {
  constructor(authService: AuthService) {
    // Пункт меню виден только администратору
    if (authService.isAdmin()) this.links.push({ url: '/system/admin', text: 'Администрирование' });
  }

  links = [
    { url: '/system/shelf', text: 'Моя полка' },
    { url: '/system/add', text: 'Добавить книгу' },
    { url: '/system/stats', text: 'Статистика' },
  ];
}
