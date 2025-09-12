import { Component } from '@angular/core';

@Component({
  selector: 'app-zeit',
  standalone: true,
  templateUrl: './zeit.html'
})
export class ZeitComponent {
  get tageszeitLang(): string {
    const now = new Date();
    const wochentag = now.toLocaleDateString('de-DE', { weekday: 'long' });
    const stunde = now.getHours();
    const tageszeit =
      stunde < 6 ? 'früher Morgen' :
      stunde < 11 ? 'Vormittag' :
      stunde < 15 ? 'Mittag' :
      stunde < 18 ? 'Nachmittag' :
      stunde < 21 ? 'Abend' : 'später Abend';
    return `${wochentag} ${tageszeit}`;
  }

  get uhrzeitLang(): string {
    const now = new Date();
    const stunde = now.getHours().toString().padStart(2, '0');
    const minute = now.getMinutes().toString().padStart(2, '0');
    return `${stunde}:${minute} Uhr`;
  }
}
