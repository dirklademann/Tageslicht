import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';
import { CalendarService, CalendarEvent } from './calendar/calendar.service';

import { WeatherComponent } from './weather/weather';
import { DatumComponent } from './datum/datum';
import { ZeitComponent } from './Zeit/zeit';
import { TermineComponent } from './termine/termine';
import { ReminderComponent } from './reminder/reminder';
import { ReminderMamaComponent } from './reminder-mama/reminder-mama';


@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    HttpClientModule,
    WeatherComponent,
    DatumComponent,
    ZeitComponent,
    TermineComponent,
    ReminderComponent,
    ReminderMamaComponent
  ],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class AppComponent implements OnInit, OnDestroy {
  constructor(public calendar: CalendarService) {}

  angemeldet = false;
  heuteEvents: CalendarEvent[] = [];
  morgenEvents: CalendarEvent[] = [];
  weatherCondition = 'Ziemlich sonnig';
  private refreshInterval: any;

  ngOnInit(): void {
    this.ladeTermine();
  }

  ngOnDestroy(): void {
    if (this.refreshInterval) {
      clearInterval(this.refreshInterval);
    }
  }

  async ladeTermine(): Promise<void> {
    await this.calendar.signin(async () => {
      this.calendar.requestAccess();
      await this.calendar.loadEvents();
      this.heuteEvents = this.calendar.getTodayEvents();
      this.morgenEvents = this.calendar.getTomorrowEvents();
      this.angemeldet = true;

      if (this.refreshInterval) {
        clearInterval(this.refreshInterval);
      }

      this.refreshInterval = setInterval(async () => {
        await this.calendar.loadEvents();
        this.heuteEvents = this.calendar.getTodayEvents();
        this.morgenEvents = this.calendar.getTomorrowEvents();
      }, 60_000);
    });
  }

  get nextEvent(): CalendarEvent | null {
    const jetzt = new Date();
    const in30Min = new Date(jetzt.getTime() + 30 * 60 * 1000);

    return this.heuteEvents.find(event => {
      const start = new Date(event.start);
      return start > jetzt && start <= in30Min;
    }) || null;
  }

  get backgroundClass(): string {
    const hour = new Date().getHours();
    const time =
      hour < 6 ? 'early' :
      hour < 11 ? 'morning' :
      hour < 15 ? 'midday' :
      hour < 18 ? 'afternoon' :
      hour < 21 ? 'evening' : 'night';

    const weather = this.weatherCondition.toLowerCase().includes('sonnig') ? 'sunny' :
                    this.weatherCondition.toLowerCase().includes('bewölkt') ? 'cloudy' :
                    this.weatherCondition.toLowerCase().includes('regen') ? 'rain' :
                    this.weatherCondition.toLowerCase().includes('schnee') ? 'snow' : 'neutral';

    return `${time}-${weather}`;
  }
}
