import { CurrencyPipe, DatePipe } from '@angular/common';
import { Component, computed, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { EVENTS } from '../events.data';

@Component({
  selector: 'app-event-details',
  imports: [CurrencyPipe, DatePipe, RouterLink],
  templateUrl: './event-details.html',
  styleUrl: './event-details.css',
})
export class EventDetails {
  // Rempli par le routeur avec le « :id » de l'URL (withComponentInputBinding)
  readonly id = input.required<string>();

  // L'id de l'URL est un texte : on le convertit en nombre pour le comparer.
  readonly event = computed(() => EVENTS.find((event) => event.id === Number(this.id())));
}
