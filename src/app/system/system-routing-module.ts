import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { authGuard } from '../shared/services/auth.guard';
import { System } from './system';
import { Admin } from './admin/admin';
import { adminGuard } from '../shared/services/admin.guard';
import { Shelf } from './shelf/shelf';
import { AddBook } from './add-book/add-book';
import { BookPage } from './book-page/book-page';
import { Stats } from './stats/stats';

// System — второй layout: шапка, меню и router-outlet для страниц
const routes: Routes = [
  {
    path: 'system', component: System, canActivate: [authGuard], children: [
      { path: '', redirectTo: 'shelf', pathMatch: 'full' },
      { path: 'shelf', component: Shelf },
      { path: 'add', component: AddBook },
      { path: 'book/:id', component: BookPage },
      { path: 'stats', component: Stats },
      { path: 'admin', component: Admin, canActivate: [adminGuard] },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class SystemRoutingModule {}
