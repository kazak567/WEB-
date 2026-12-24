import { isDevMode } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { throwError } from 'rxjs';

// Локально (ng serve) — отдельный json-server, на хостинге — тот же адрес, что и сайт
export const API = isDevMode() ? 'http://localhost:3000' : '/api';

/** Превращает ошибку HTTP в понятный пользователю текст */
export function handleError(error: HttpErrorResponse) {
  const text = error.status === 0
    ? 'Сервер недоступен. Запустите его командой npm run server'
    : `Ошибка сервера: ${error.status}`;
  return throwError(() => new Error(text));
}
