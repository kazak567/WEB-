/** Статус книги (enum из ЛР3). Значения совпадают с теми, что лежат в db.json */
export enum BookStatus {
  Want = 'want',
  Reading = 'reading',
  Done = 'done',
}

export const STATUS_NAMES: Record<BookStatus, string> = {
  [BookStatus.Want]: 'Хочу прочитать',
  [BookStatus.Reading]: 'Читаю',
  [BookStatus.Done]: 'Прочитано',
};

export interface Book {
  id?: number; // id выдаёт json-server
  userId: number;
  title: string;
  author: string;
  genre: string;
  pages: number;
  status: BookStatus;
  currentPage: number;
  rating: number; // 0 — без оценки
  quotes: string; // по одной цитате в строке
  notes: string;
  addedAt: string;
}
