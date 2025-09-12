@echo off
SETLOCAL ENABLEDELAYEDEXPANSION

echo [1/5] Erzeuge src\index.html...
> src\index.html (
echo ^<!DOCTYPE html^>
echo ^<html lang="de"^>
echo ^<head^>
echo   ^<meta charset="utf-8" /^>
echo   ^<title^>Tageslicht^</title^>
echo   ^<base href="/" /^>
echo   ^<meta name="viewport" content="width=device-width, initial-scale=1" /^>
echo   ^<script src="https://apis.google.com/js/api.js"^>^</script^>
echo ^</head^>
echo ^<body^>
echo   ^<app-root^>^</app-root^>
echo ^</body^>
echo ^</html^>
)

echo [2/5] Erzeuge src\app\app.config.ts...
> src\app\app.config.ts (
echo import { ApplicationConfig } from '@angular/core';
echo export const appConfig: ApplicationConfig = { providers: [] };
)

echo [3/5] Erzeuge src\app\app.ts...
> src\app\app.ts (
echo import { Component } from '@angular/core';
echo import { CommonModule } from '@angular/common';
echo import { DailyScheduleComponent } from './daily-schedule/daily-schedule';
echo @Component({
echo   selector: 'app-root',
echo   standalone: true,
echo   imports: [CommonModule, DailyScheduleComponent],
echo   template: `
echo     ^<h1^>Tageslicht^</h1^>
echo     ^<app-daily-schedule^>^</app-daily-schedule^>
echo   `
echo })
echo export class AppComponent {}
)

echo [4/5] Erzeuge src\app\daily-schedule\daily-schedule.ts...
mkdir src\app\daily-schedule >nul 2>&1
> src\app\daily-schedule\daily-schedule.ts (
echo import { Component } from '@angular/core';
echo import { CommonModule } from '@angular/common';
echo import { CalendarService } from '../calendar.service';
echo @Component({
echo   selector: 'app-daily-schedule',
echo   standalone: true,
echo   imports: [CommonModule],
echo   template: `
echo     ^<h2^>Termine heute^</h2^>
echo     ^<button (click)="connectGoogle()"^>Google Kalender verbinden^</button^>
echo     ^<div *ngIf="events.length === 0"^>Keine Termine vorhanden^</div^>
echo     ^<div *ngFor="let event of events"^>
echo       ^<strong^>{{ formatTime(event.start) }}^</strong^>: {{ event.summary }}
echo     ^</div^>
echo   `
echo })
echo export class DailyScheduleComponent {
echo   events: { start: string; summary: string }[] = [];
echo   constructor(private calendarService: CalendarService) {}
echo   async connectGoogle() {
echo     try {
echo       await this.calendarService.initClient();
echo       await this.calendarService.signIn();
echo       this.events = await this.calendarService.getTodayEvents();
echo     } catch (error) {
echo       console.error('Fehler beim Verbinden mit Google Kalender:', error);
echo     }
echo   }
echo   formatTime(dateString: string): string {
echo     const date = new Date(dateString);
echo     return date.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
echo   }
echo }
)

echo [5/5] Erzeuge src\app\calendar.service.ts...
> src\app\calendar.service.ts (
echo import { Injectable } from '@angular/core';
echo import { loadGapiInsideDOM } from 'gapi-script';
echo @Injectable({ providedIn: 'root' })
echo export class CalendarService {
echo   private readonly CLIENT_ID = "830238350801-idpme2jv45fnsebmv86iu3sarrdt1msj.apps.googleusercontent.com";
echo   private readonly API_KEY = "AIzaSyBumzCIL-2Q1gn9jbSXqaRi4bDoVAulcC8";
echo   private readonly SCOPES = "https://www.googleapis.com/auth/calendar.readonly";
echo   private gapiLoaded = false;
echo   async initClient(): Promise<void> {
echo     if (this.gapiLoaded) return;
echo     await loadGapiInsideDOM();
echo     const gapi = (window as any).gapi;
echo     return new Promise((resolve, reject) => {
echo       gapi.load("client:auth2", async () => {
echo         try {
echo           await gapi.client.init({
echo             apiKey: this.API_KEY,
echo             clientId: this.CLIENT_ID,
echo             discoveryDocs: ["https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest"],
echo             scope: this.SCOPES
echo           });
echo           this.gapiLoaded = true;
echo           console.log("Google API erfolgreich initialisiert");
echo           resolve();
echo         } catch (error) {
echo           console.error("Fehler bei initClient:", error);
echo           reject(error);
echo         }
echo       });
echo     });
echo   }
echo   async signIn(): Promise<void> {
echo     const gapi = (window as any).gapi;
echo     const authInstance = gapi.auth2.getAuthInstance();
echo     if (!authInstance) throw new Error("Google Auth nicht initialisiert");
echo     try {
echo       const user = await authInstance.signIn({ prompt: "select_account" });
echo       const token = user.getAuthResponse().access_token;
echo       gapi.client.setToken({ access_token: token });
echo       console.log("Anmeldung erfolgreich, Token gesetzt:", token);
echo     } catch (error) {
echo       console.error("Fehler bei Anmeldung:", error);
echo       throw error;
echo     }
echo   }
echo   async getTodayEvents(): Promise<{ start: string; summary: string }[]> {
echo     const gapi = (window as any).gapi;
echo     const now = new Date(); now.setHours(0, 0, 0, 0);
echo     const end = new Date(); end.setHours(23, 59, 59, 999);
echo     try {
echo       const response = await gapi.client.calendar.events.list({
echo         calendarId: "primary",
echo         timeMin: now.toISOString(),
echo         timeMax: end.toISOString(),
echo         showDeleted: false,
echo         singleEvents: true,
echo         orderBy: "startTime"
echo       });
echo       console.log("API-Antwort:", response);
echo       return response.result.items.map((event: any) => ({
echo         start: event.start.dateTime || event.start.date,
echo         summary: event.summary || "(Kein Titel)"
echo       }));
echo     } catch (error) {
echo       console.error("Fehler beim Laden der Termine:", error);
echo       return [];
echo     }
echo   }
echo }
)

echo [✔] Alle Dateien wurden erfolgreich erstellt.
ENDLOCAL
