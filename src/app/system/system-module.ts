import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared-module';
import { DropdownDirective } from '../shared/directives/dropdown.directive';
import { ProgressPercentPipe } from '../shared/pipes/progress-percent.pipe';
import { SystemRoutingModule } from './system-routing-module';
import { System } from './system';
import { Admin } from './admin/admin';
import { Header } from './header/header';
import { Sidebar } from './sidebar/sidebar';
import { Shelf } from './shelf/shelf';
import { BookCover } from './book-cover/book-cover';
import { BookForm } from './book-form/book-form';
import { AddBook } from './add-book/add-book';
import { BookPage } from './book-page/book-page';
import { Stats } from './stats/stats';

@NgModule({
  declarations: [
    System, Header, Sidebar, Shelf, BookCover, BookForm, AddBook, BookPage, Stats, Admin,
    DropdownDirective, ProgressPercentPipe,
  ],
  imports: [SharedModule, SystemRoutingModule],
})
export class SystemModule {}
