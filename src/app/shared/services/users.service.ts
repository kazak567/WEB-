import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError, map } from 'rxjs';
import { User } from '../models/user.model';
import { API, handleError } from './api';

@Injectable({ providedIn: 'root' })
export class UsersService {
  constructor(private http: HttpClient) {}

  getUserByEmail(email: string): Observable<User | undefined> {
    return this.http
      .get<User[]>(`${API}/users?email=${encodeURIComponent(email)}`)
      .pipe(map(users => users[0]), catchError(handleError));
  }

  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${API}/users`).pipe(catchError(handleError));
  }

  /** PATCH меняет только переданное поле */
  setBlocked(id: number, blocked: boolean): Observable<User> {
    return this.http.patch<User>(`${API}/users/${id}`, { blocked }).pipe(catchError(handleError));
  }

  /** json-server сам удалит и книги с этим userId */
  deleteUser(id: number): Observable<unknown> {
    return this.http.delete(`${API}/users/${id}`).pipe(catchError(handleError));
  }

  createNewUser(user: User): Observable<User> {
    return this.http.post<User>(`${API}/users`, user).pipe(catchError(handleError));
  }
}
