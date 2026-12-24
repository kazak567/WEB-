import { Component, Input } from '@angular/core';

/** Обложка, нарисованная стилями */
@Component({
  selector: 'app-book-cover',
  standalone: false,
  template: `
    <div class="cover c{{ color }}">
      <small>{{ author || 'Автор' }}</small>
      <b>{{ title || 'Название' }}</b>
      <small>{{ genre }}</small>
    </div>
  `,
})
export class BookCover {
  @Input() title = '';
  @Input() author = '';
  @Input() genre = '';

  // Цвет зависит от названия, поэтому у одной книги он всегда одинаковый
  get color(): number {
    let sum = 0;
    for (const letter of this.title) sum += letter.charCodeAt(0);
    return sum % 5;
  }
}
