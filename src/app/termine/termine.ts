import { Component, Input, Output, EventEmitter } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { CalendarEvent } from '../calendar/calendar.service';

@Component({
  selector: 'app-termine',
  standalone: true,
  imports: [CommonModule, DatePipe],
  templateUrl: './termine.html'
})
export class TermineComponent {
  @Input() heuteEvents: CalendarEvent[] = [];
  @Input() morgenEvents: CalendarEvent[] = [];
  @Input() angemeldet = false;

  @Output() verbinden = new EventEmitter<void>();

  onVerbindenClick(): void {
    this.verbinden.emit();
  }
}
