import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-reminder-mama',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reminder-mama.html',
})
export class ReminderMamaComponent implements OnInit, OnDestroy {
  trinkSpruch: string | null = null;
  private reminderInterval: any;
  private lastSpruch: string | null = null;

  private sprueche: string[] = [
    "Wasser marsch, Mama! Dein Körper ist kein Kaktus 🌵",
    "Trinken nicht vergessen – Kaffee zählt leider nicht ☕️😉",
    "Hydration ist der neue Wellness-Trend 💧",
    "Wenn du das liest, ist es Zeit für einen Schluck!",
    "Dein Tee fühlt sich einsam – gib ihm Gesellschaft 🍵",
    "Wasser trinken = Falten vertreiben. Sag Hallo zur Jugend! 😄",
    "Mama, dein innerer Flamingo braucht einen Teich 🦩💦"
  ];

  ngOnInit(): void {
    this.startTrinkReminder();
  }

  ngOnDestroy(): void {
    if (this.reminderInterval) {
      clearInterval(this.reminderInterval);
    }
  }

  startTrinkReminder(): void {
    const jetzt = new Date();
    const stunde = jetzt.getHours();

    if (stunde >= 9 && stunde <= 18) {
      this.zeigeSpruch(); // Sofort beim Start
      this.reminderInterval = setInterval(() => {
        this.zeigeSpruch();
      }, 2 * 60 * 60 * 1000); // alle 2 Stunden
    }
  }

  zeigeSpruch(): void {
    let spruch = this.sprueche[Math.floor(Math.random() * this.sprueche.length)];

    while (spruch === this.lastSpruch && this.sprueche.length > 1) {
      spruch = this.sprueche[Math.floor(Math.random() * this.sprueche.length)];
    }

    this.lastSpruch = spruch;
    this.trinkSpruch = spruch;

    const audio = new Audio('assets/trink.mp3');
    audio.play().catch(() => {});

    // Automatisch nach 30 Sekunden ausblenden
    setTimeout(() => {
      this.trinkSpruch = null;
    }, 30_000);
  }

  spruchGelesen(): void {
    this.trinkSpruch = null;
  }
}
