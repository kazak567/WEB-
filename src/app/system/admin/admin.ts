import { Component, OnInit, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { Book } from '../../shared/models/book.model';
import { User } from '../../shared/models/user.model';
import { BooksService } from '../../shared/services/books.service';
import { UsersService } from '../../shared/services/users.service';

/** Панель администратора: пользователи и их книги */
@Component({ selector: 'app-admin', standalone: false, templateUrl: './admin.html' })
export class Admin implements OnInit {
  users = signal<User[]>([]);
  books = signal<Book[]>([]);
  error = signal('');

  constructor(private usersService: UsersService, private booksService: BooksService) {}

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    // forkJoin ждёт оба ответа сервера
    forkJoin([this.usersService.getUsers(), this.booksService.getAllBooks()]).subscribe({
      next: ([users, books]) => {
        this.users.set(users);
        this.books.set(books);
        this.error.set('');
      },
      error: (e: Error) => this.error.set(e.message),
    });
  }

  countBooks(userId: number): number {
    return this.books().filter(b => b.userId === userId).length;
  }

  toggleBlock(user: User): void {
    this.usersService.setBlocked(user.id!, !user.blocked).subscribe({
      next: () => this.load(),
      error: (e: Error) => this.error.set(e.message),
    });
  }

  removeUser(user: User): void {
    if (!confirm(`Удалить пользователя ${user.name} и все его книги?`)) return;
    this.usersService.deleteUser(user.id!).subscribe({
      next: () => this.load(),
      error: (e: Error) => this.error.set(e.message),
    });
  }

  removeBook(book: Book): void {
    if (!confirm(`Удалить книгу «${book.title}»?`)) return;
    this.booksService.deleteBook(book.id!).subscribe({
      next: () => this.load(),
      error: (e: Error) => this.error.set(e.message),
    });
  }

  ownerName(userId: number): string {
    return this.users().find(u => u.id === userId)?.name ?? '—';
  }
}
