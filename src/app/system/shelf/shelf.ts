import { Component, OnInit, computed, signal } from '@angular/core';
import { Book, BookStatus, STATUS_NAMES } from '../../shared/models/book.model';
import { AuthService } from '../../shared/services/auth.service';
import { BooksService } from '../../shared/services/books.service';

@Component({ selector: 'app-shelf', standalone: false, templateUrl: './shelf.html' })
export class Shelf implements OnInit {
  books = signal<Book[]>([]);
  search = signal('');
  status = signal<BookStatus | ''>('');
  loading = signal(true);
  error = signal('');

  statuses = Object.values(BookStatus);
  names = STATUS_NAMES;

  // computed пересчитывается сам, когда меняются книги, поиск или фильтр
  filtered = computed(() => {
    const text = this.search().trim().toLowerCase();
    const status = this.status();
    return this.books().filter(b =>
      (!status || b.status === status) &&
      `${b.title} ${b.author}`.toLowerCase().includes(text));
  });

  constructor(private booksService: BooksService, private auth: AuthService) {}

  ngOnInit(): void {
    this.booksService.getBooks(this.auth.getUser()!.id!).subscribe({
      next: books => { this.books.set(books); this.loading.set(false); },
      error: (e: Error) => { this.error.set(e.message); this.loading.set(false); },
    });
  }
}
