import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Book, BookStatus, STATUS_NAMES } from '../../shared/models/book.model';

/** Форма книги (шаблонный подход) с живым предпросмотром. Нужна для добавления и изменения */
@Component({ selector: 'app-book-form', standalone: false, templateUrl: './book-form.html' })
export class BookForm {
  @Input({ required: true }) book!: Book;
  @Input() submitText = 'Сохранить';
  @Output() saved = new EventEmitter<Book>();

  BookStatus = BookStatus; // чтобы enum был виден в шаблоне
  statuses = Object.values(BookStatus);
  names = STATUS_NAMES;

  /** Непустые строки поля «Цитаты» */
  get quoteList(): string[] {
    return this.book.quotes.split('\n').filter(line => line.trim());
  }

  onSubmit(): void {
    const result: Book = { ...this.book, title: this.book.title.trim(), author: this.book.author.trim() };
    // Страница и оценка должны соответствовать статусу
    if (result.status === BookStatus.Done) result.currentPage = result.pages;
    if (result.status === BookStatus.Want) result.currentPage = 0;
    if (result.status !== BookStatus.Done) result.rating = 0;
    this.saved.emit(result);
  }
}
