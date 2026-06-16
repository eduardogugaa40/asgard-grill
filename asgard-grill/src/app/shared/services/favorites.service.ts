import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { MenuItem } from '../models/models';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private favs$ = new BehaviorSubject<MenuItem[]>([]);
  favorites$ = this.favs$.asObservable();

  get favorites(): MenuItem[] { return this.favs$.value; }

  toggle(item: MenuItem): void {
    const current = this.favs$.value;
    const exists = current.find(f => f.id === item.id);
    if (exists) {
      this.favs$.next(current.filter(f => f.id !== item.id));
    } else {
      this.favs$.next([...current, item]);
    }
  }

  isFavorite(itemId: string): boolean {
    return this.favs$.value.some(f => f.id === itemId);
  }
}
