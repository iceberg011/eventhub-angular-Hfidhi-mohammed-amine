import { Component, computed, inject, signal } from '@angular/core';
import { EventCard } from '../event-card/event-card';
import { EVENTS, EventItem } from '../events.data';
import { Favorites } from '../favorites';

@Component({
  selector: 'app-event-list',
  imports: [EventCard],
  templateUrl: './event-list.html',
  styleUrl: './event-list.css',
})
export class EventList {
  private readonly favorites = inject(Favorites);

  // « Rencontre » n'a pas encore d'événement : ce filtre affiche le bloc @empty.
  readonly categories = ['Tous', 'Atelier', 'Conférence', 'Sport', 'Rencontre'];

  readonly events = signal<EventItem[]>(EVENTS);
  readonly selectedCategory = signal('Tous');

  // Recalculés automatiquement quand un signal utilisé change.
  readonly favoriteCount = computed(() => this.favorites.ids().length);
  readonly filteredEvents = computed(() => {
    const category = this.selectedCategory();
    return category === 'Tous'
      ? this.events()
      : this.events().filter((event) => event.category === category);
  });

  isFavorite(id: number): boolean {
    return this.favorites.ids().includes(id);
  }

  onToggleFavorite(id: number): void {
    this.favorites.ids.update((ids) =>
      ids.includes(id) ? ids.filter((favoriteId) => favoriteId !== id) : [...ids, id],
    );
  }
}
