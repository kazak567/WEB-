import { LOCALE_ID, NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeRu from '@angular/common/locales/ru';
import { BrowserModule } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http';
import { App } from './app';
import { AppRoutingModule } from './app-routing-module';
import { AuthModule } from './auth/auth-module';
import { SystemModule } from './system/system-module';

registerLocaleData(localeRu); // русские даты и числа в пайпах

@NgModule({
  declarations: [App],
  // AppRoutingModule последним: в нём маршрут '**', он должен проверяться в конце
  imports: [BrowserModule, AuthModule, SystemModule, AppRoutingModule],
  providers: [provideBrowserGlobalErrorListeners(), provideHttpClient(), { provide: LOCALE_ID, useValue: 'ru' }],
  bootstrap: [App],
})
export class AppModule {}
