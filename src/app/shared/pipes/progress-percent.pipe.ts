import { Pipe, PipeTransform } from '@angular/core';

/** Свой пайп: прогресс чтения в процентах */
@Pipe({ name: 'progressPercent', standalone: false })
export class ProgressPercentPipe implements PipeTransform {
  transform(currentPage: number, pages: number): number {
    if (!pages) return 0;
    return Math.min(100, Math.round((currentPage / pages) * 100));
  }
}
