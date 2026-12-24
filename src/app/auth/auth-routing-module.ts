import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Auth } from './auth';
import { Login } from './login/login';
import { Registration } from './registration/registration';

// Auth — первый layout, страницы подставляются в его router-outlet
const routes: Routes = [
  {
    path: '', component: Auth, children: [
      { path: '', redirectTo: 'login', pathMatch: 'full' }, // пустой адрес → вход
      { path: 'login', component: Login },
      { path: 'registration', component: Registration },
    ],
  },
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule],
})
export class AuthRoutingModule {}
