import { Injectable } from '@angular/core';

export interface CalendarEvent {
  start: Date;
  summary: string;
}

@Injectable({ providedIn: 'root' })
export class CalendarService {
  private readonly CLIENT_ID = '830238350801-idpme2jv45fnsebmv86iu3sarrdt1msj.apps.googleusercontent.com';
  private readonly API_KEY = 'AIzaSyBumzCIL-2Q1gn9jbSXqaRi4bDoVAulcC8';
  private readonly SCOPES = 'https://www.googleapis.com/auth/calendar.readonly';

  private tokenClient: any;
  private gapiLoaded = false;
  private allEvents: CalendarEvent[] = [];

  async signin(callback: () => void): Promise<void> {
    const gapi = (window as any).gapi;
    const google = (window as any).google;

    if (!this.gapiLoaded) {
      const { loadGapiInsideDOM } = await import('gapi-script');
      await loadGapiInsideDOM();

      await new Promise<void>((resolve, reject) => {
        gapi.load('client', async () => {
          try {
            await gapi.client.init({
              apiKey: this.API_KEY,
              discoveryDocs: ['https://www.googleapis.com/discovery/v1/apis/calendar/v3/rest'],
            });

            this.tokenClient = google.accounts.oauth2.initTokenClient({
              client_id: this.CLIENT_ID,
              scope: this.SCOPES,
              prompt: 'consent',
              callback: (tokenResponse: any) => {
                gapi.client.setToken(tokenResponse); // ✅ Token aktiv setzen
                callback();
              },
            });

            this.gapiLoaded = true;
            resolve();
          } catch (error) {
            console.error('Fehler bei gapi init:', error);
            reject();
          }
        });
      });
    } else {
      this.tokenClient?.requestAccessToken({ prompt: 'consent' });
    }
  }

  requestAccess(): void {
    this.tokenClient?.requestAccessToken({ prompt: 'consent' });
  }

  async loadEvents(): Promise<void> {
    const gapi = (window as any).gapi;
    const now = new Date();
    const tomorrowEnd = new Date(now);
    tomorrowEnd.setDate(tomorrowEnd.getDate() + 1);
    tomorrowEnd.setHours(23, 59, 59, 999);

    const response = await gapi.client.calendar.events.list({
      calendarId: 'primary',
      timeMin: now.toISOString(),
      timeMax: tomorrowEnd.toISOString(),
      showDeleted: false,
      singleEvents: true,
      orderBy: 'startTime',
    });

    const items = response?.result?.items || [];
    this.allEvents = items.map((event: any): CalendarEvent => ({
      start: new Date(event.start.dateTime || event.start.date),
      summary: event.summary || '(Kein Titel)',
    }));
  }

  getTodayEvents(): CalendarEvent[] {
    const now = new Date();
    const end = new Date();
    end.setHours(23, 59, 59, 999);
    return this.allEvents.filter(e => e.start >= now && e.start <= end);
  }

  getTomorrowEvents(): CalendarEvent[] {
    const start = new Date();
    start.setDate(start.getDate() + 1);
    start.setHours(0, 0, 0, 0);
    const end = new Date(start);
    end.setHours(23, 59, 59, 999);
    return this.allEvents.filter(e => e.start >= start && e.start <= end);
  }
}
