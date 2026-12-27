import { Injectable, signal } from '@angular/core';

// Un service partagé garde les favoris quand on change de page.
@Injectable({ providedIn: 'root' })
export class Favorites {
  readonly ids = signal<number[]>([]);
}
