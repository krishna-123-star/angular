import { NgModule, provideBrowserGlobalErrorListeners } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing-module';
import { App } from './app';
import { Welcome } from './welcome/welcome';
import { UserStyle } from './user-style/user-style';
import { Counter } from './counter/counter';
import { ImageGallery } from './image-gallery/image-gallery';
import { FormsModule } from '@angular/forms';
import { Login } from './login/login';

@NgModule({
  declarations: [
    App,
    Welcome,
    UserStyle,
    Counter,
    ImageGallery,
    Login
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    FormsModule
  ],
  providers: [
    provideBrowserGlobalErrorListeners()
  ],
  bootstrap: [App]
})
export class AppModule { }
