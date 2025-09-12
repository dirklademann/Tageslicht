import { Component } from '@angular/core';

@Component({
  selector: 'app-datum',
  standalone: true,
  templateUrl: './datum.html'
})
export class DatumComponent {
  get datumLang(): string {
    const now = new Date();
    const tag = now.getDate().toString().padStart(2, '0');
    const monat = now.toLocaleDateString('de-DE', { month: 'long' });
    const jahr = now.getFullYear();
    return `${tag} ${monat} ${jahr}`;
  }
}
