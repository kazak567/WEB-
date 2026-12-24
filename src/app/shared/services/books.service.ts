import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, catchError } from 'rxjs';
import { Book } from '../models/book.model';
import { API, handleError } from './api';

/** Все запросы к книгам: GET, POST, PUT, DELETE */
@Injectable({ providedIn: 'root' })
export class BooksService {
  constructor(private http: HttpClient) {}

  getBooks(userId: number): Observable<Book[]> {
    return this.http.get<Book[]>(`${API}/books?userId=${userId}`).pipe(catchError(handleError));
  }

  /** Книги всех пользователей (для администратора) */
  getAllBooks(): Observable<Book[]> {
    return this.http.get<Book[]>(`${API}/books`).pipe(catchError(handleError));
  }

  getBook(id: number): Observable<Book> {
    return this.http.get<Book>(`${API}/books/${id}`).pipe(catchError(handleError));
  }

  addBook(book: Book): Observable<Book> {
    return this.http.post<Book>(`${API}/books`, book).pipe(catchError(handleError));
  }

  updateBook(book: Book): Observable<Book> {
    return this.http.put<Book>(`${API}/books/${book.id}`, book).pipe(catchError(handleError));
  }

  deleteBook(id: number): Observable<unknown> {
    return this.http.delete(`${API}/books/${id}`).pipe(catchError(handleError));
  }
}
