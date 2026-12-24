import { Component, OnInit, computed, signal } from '@angular/core';
import { Book, BookStatus } from '../../shared/models/book.model';
import { AuthService } from '../../shared/services/auth.service';
import { BooksService } from '../../shared/services/books.service';

@Component({ selector: 'app-stats', standalone: false, templateUrl: './stats.html' })
export class Stats implements OnInit {
  books = signal<Book[]>([]);
  error = signal('');

  private done = computed(() => this.books().filter(b => b.status === BookStatus.Done));

  doneCount = computed(() => this.done().length);

  // Учитываются и страницы книг, которые ещё читаются
  pagesRead = computed(() => this.books().reduce((sum, b) => sum + b.currentPage, 0));

  averageRating = computed(() => {
    const rated = this.done().filter(b => b.rating > 0);
    return rated.length ? rated.reduce((sum, b) => sum + b.rating, 0) / rated.length : 0;
  });

  // Самый частый жанр среди прочитанных книг
  favoriteGenre = computed(() => {
    const counts = new Map<string, number>();
    for (const b of this.done()) counts.set(b.genre, (counts.get(b.genre) ?? 0) + 1);
    return [...counts].sort((a, b) => b[1] - a[1])[0]?.[0] ?? '—';
  });

  constructor(private booksService: BooksService, private auth: AuthService) {}

  ngOnInit(): void {
    this.booksService.getBooks(this.auth.getUser()!.id!).subscribe({
      next: books => this.books.set(books),
      error: (e: Error) => this.error.set(e.message),
    });
  }
}
