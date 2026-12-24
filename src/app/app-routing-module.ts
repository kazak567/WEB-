import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';

// Корневые роуты: пустой и неизвестный адрес ведут на вход
const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: '**', redirectTo: 'login' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
