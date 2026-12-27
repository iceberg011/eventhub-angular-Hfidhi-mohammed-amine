import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, input, output } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EventItem } from '../events.data';

@Component({
  selector: 'app-event-card',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './event-card.html',
  styleUrl: './event-card.css',
})
export class EventCard {
  // Données reçues du parent (EventList)
  readonly event = input.required<EventItem>();
  readonly favorite = input(false);

  // Événement envoyé au parent avec l'id de la carte
  readonly toggleFavorite = output<number>();

  onToggle(): void {
    this.toggleFavorite.emit(this.event().id);
  }
}
