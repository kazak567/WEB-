import { Injectable } from '@angular/core';
import { User } from '../models/user.model';

/** Состояние входа хранится в localStorage и переживает обновление страницы */
@Injectable({ providedIn: 'root' })
export class AuthService {
  login(user: User): void {
    const { password, ...safeUser } = user; // пароль в браузере не сохраняем
    localStorage.setItem('user', JSON.stringify(safeUser));
  }

  logout(): void {
    localStorage.removeItem('user');
  }

  isLoggedIn(): boolean {
    return this.getUser() !== null;
  }

  isAdmin(): boolean {
    return this.getUser()?.role === 'admin';
  }

  getUser(): Omit<User, 'password'> | null {
    const data = localStorage.getItem('user');
    return data ? JSON.parse(data) : null;
  }
}
