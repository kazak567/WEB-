import { Component, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Book, BookStatus } from '../../shared/models/book.model';
import { AuthService } from '../../shared/services/auth.service';
import { BooksService } from '../../shared/services/books.service';

@Component({
  selector: 'app-add-book',
  standalone: false,
  template: `
    <h1>Добавить книгу</h1>
    @if (error()) { <div class="alert alert-danger">{{ error() }}</div> }
    <app-book-form [book]="book" submitText="Поставить на полку" (saved)="onSave($event)" />
  `,
})
export class AddBook {
  book: Book;
  error = signal('');

  constructor(private booksService: BooksService, private router: Router, auth: AuthService) {
    this.book = {
      userId: auth.getUser()!.id!, title: '', author: '', genre: '', pages: 100,
      status: BookStatus.Want, currentPage: 0, rating: 0, quotes: '', notes: '',
      addedAt: new Date().toISOString().slice(0, 10),
    };
  }

  onSave(book: Book): void {
    this.error.set('');
    this.booksService.addBook(book).subscribe({
      next: created => this.router.navigate(['/system/book', created.id], { queryParams: { created: true } }),
      error: (e: Error) => this.error.set(e.message),
    });
  }
}
