import { Component, OnInit, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Book, BookStatus, STATUS_NAMES } from '../../shared/models/book.model';
import { Message } from '../../shared/models/message.model';
import { AuthService } from '../../shared/services/auth.service';
import { BooksService } from '../../shared/services/books.service';

@Component({ selector: 'app-book-page', standalone: false, templateUrl: './book-page.html' })
export class BookPage implements OnInit {
  book = signal<Book | null>(null);
  message = signal<Message | null>(null);
  editing = signal(false);

  names = STATUS_NAMES;
  draft!: Book; // копия для редактирования: отмена не портит оригинал
  page = 0;

  constructor(
    private booksService: BooksService,
    private auth: AuthService,
    private route: ActivatedRoute,
    private router: Router,
  ) {}

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    this.booksService.getBook(id).subscribe({
      next: book => {
        if (book.userId !== this.auth.getUser()!.id) {
          this.showError('Это книга другого пользователя');
          return;
        }
        this.setBook(book);
        if (this.route.snapshot.queryParams['created']) {
          this.message.set(new Message('success', 'Книга добавлена на полку'));
        }
      },
      error: (e: Error) => this.showError(e.message),
    });
  }

  startEdit(): void {
    this.draft = { ...this.book()! };
    this.editing.set(true);
  }

  /** Быстрое обновление прогресса */
  savePage(): void {
    const book = this.book()!;
    const done = this.page === book.pages;
    this.save({ ...book, currentPage: this.page, status: done ? BookStatus.Done : BookStatus.Reading, rating: done ? book.rating : 0 });
  }

  /** PUT */
  save(book: Book): void {
    this.booksService.updateBook(book).subscribe({
      next: saved => {
        this.setBook(saved);
        this.editing.set(false);
        this.message.set(new Message('success', 'Изменения сохранены'));
      },
      error: (e: Error) => this.showError(e.message),
    });
  }

  /** DELETE */
  remove(): void {
    if (!confirm('Удалить книгу с полки?')) return;
    this.booksService.deleteBook(this.book()!.id!).subscribe({
      next: () => this.router.navigate(['/system/shelf']),
      error: (e: Error) => this.showError(e.message),
    });
  }

  private setBook(book: Book): void {
    this.page = book.currentPage;
    this.book.set(book);
  }

  private showError(text: string): void {
    this.message.set(new Message('danger', text));
  }
}
