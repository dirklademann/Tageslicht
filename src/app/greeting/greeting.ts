import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-greeting',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './greeting.html',
})
export class GreetingComponent implements OnInit {
  greeting: string = '';

  ngOnInit(): void {
    const hour = new Date().getHours();
    if (hour < 6) this.greeting = 'Guten frühen Morgen, Mama';
    else if (hour < 9) this.greeting = 'Guten Morgen, Mama';
    else if (hour < 11) this.greeting = 'Guten Vormittag, Mama';
    else if (hour < 13) this.greeting = 'Guten Mittag, Mama';
    else if (hour < 17) this.greeting = 'Guten Nachmittag, Mama';
    else if (hour < 21) this.greeting = 'Guten Abend, Mama';
    else this.greeting = 'Gute Nacht, Mama';
  }
}
