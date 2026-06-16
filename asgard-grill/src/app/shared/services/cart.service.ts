import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CartItem, MenuItem } from '../models/models';

@Injectable({ providedIn: 'root' })
export class CartService {
  private items$ = new BehaviorSubject<CartItem[]>([]);
  cart$ = this.items$.asObservable();

  get items(): CartItem[] { return this.items$.value; }

  get total(): number {
    return this.items.reduce((s, i) => s + i.menuItem.price * i.quantity, 0);
  }

  get count(): number {
    return this.items.reduce((s, i) => s + i.quantity, 0);
  }

  add(menuItem: MenuItem, quantity = 1, notes = ''): void {
    const current = this.items$.value;
    const idx = current.findIndex(i => i.menuItem.id === menuItem.id);
    if (idx >= 0) {
      const updated = [...current];
      updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
      this.items$.next(updated);
    } else {
      this.items$.next([...current, { menuItem, quantity, notes }]);
    }
  }

  remove(menuItemId: string): void {
    this.items$.next(this.items.filter(i => i.menuItem.id !== menuItemId));
  }

  updateQuantity(menuItemId: string, quantity: number): void {
    if (quantity <= 0) { this.remove(menuItemId); return; }
    this.items$.next(this.items.map(i =>
      i.menuItem.id === menuItemId ? { ...i, quantity } : i
    ));
  }

  clear(): void { this.items$.next([]); }
}
