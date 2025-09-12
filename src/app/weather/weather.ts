import { Component, OnInit, OnDestroy, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-weather',
  standalone: true,
  templateUrl: './weather.html',
  styleUrls: ['weather.css'],
  imports: []
})
export class WeatherComponent implements OnInit, OnDestroy {
  zustand = 'Lade...';
  temperatur = 0;
  wind = 0;
  feuchtigkeit = 0;

  private refreshInterval: any;
  private http = inject(HttpClient);

  private readonly API_KEY = '6e051e7a7ff9dcf1a93bfbc51b3aa2bc'; // 🔑 Dein Key
  private readonly STADT = 'Kelberg,de';

  ngOnInit(): void {
    this.ladeWetter();
    this.refreshInterval = setInterval(() => this.ladeWetter(), 60_000); // alle Minute
  }

  ngOnDestroy(): void {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
  }

  ladeWetter(): void {
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${this.STADT}&units=metric&lang=de&appid=${this.API_KEY}`;

    this.http.get<any>(url).subscribe({
      next: (data) => {
        this.temperatur = Math.round(data.main.temp);
        this.wind = Math.round(data.wind.speed);
        this.feuchtigkeit = data.main.humidity;
        this.zustand = data.weather[0].description;
      },
      error: (err) => {
        console.error('Fehler beim Laden der Wetterdaten:', err);
        this.zustand = 'Fehler beim Laden';
      }
    });
  }
}
