import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CalendarEvent } from '../calendar/calendar.service';

@Component({
  selector: 'app-reminder',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reminder.html',
  styleUrls: ['../app.css']
})
export class ReminderComponent {
  @Input() nextEvent: CalendarEvent | null = null;
}
