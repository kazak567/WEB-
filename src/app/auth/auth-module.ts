import { NgModule } from '@angular/core';
import { SharedModule } from '../shared/shared-module';
import { AuthRoutingModule } from './auth-routing-module';
import { Auth } from './auth';
import { Login } from './login/login';
import { Registration } from './registration/registration';

@NgModule({
  declarations: [Auth, Login, Registration],
  imports: [SharedModule, AuthRoutingModule],
})
export class AuthModule {}
