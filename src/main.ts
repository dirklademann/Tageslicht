import { bootstrapApplication } from '@angular/platform-browser';
import { AppComponent } from './app/app';
import { LOCALE_ID } from '@angular/core';
import { registerLocaleData } from '@angular/common';
import localeDe from '@angular/common/locales/de';

registerLocaleData(localeDe);

bootstrapApplication(AppComponent, {
  providers: [{ provide: LOCALE_ID, useValue: 'de-DE' }]
});
