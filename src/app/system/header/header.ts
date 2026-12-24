import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';

@Component({ selector: 'app-header', standalone: false, templateUrl: './header.html' })
export class Header {
  today = new Date();
  name: string;

  constructor(private authService: AuthService, private router: Router) {
    this.name = authService.getUser()?.name ?? '';
  }

  onLogout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
