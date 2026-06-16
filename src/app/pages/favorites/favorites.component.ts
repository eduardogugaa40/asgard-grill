import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FavoritesService } from '../../shared/services/favorites.service';
import { CartService } from '../../shared/services/cart.service';
import { ToastService } from '../../shared/services/toast.service';
import { MenuItem } from '../../shared/models/models';

@Component({
  selector: 'app-favorites',
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss']
})
export class FavoritesComponent {
  selectedItem: MenuItem | null = null;
  itemQuantity = 1;
  itemNotes = '';

  constructor(
    public favService: FavoritesService,
    public cartService: CartService,
    private toast: ToastService,
    private router: Router
  ) {}

  openItem(item: MenuItem): void {
    this.selectedItem = item;
    this.itemQuantity = 1;
    this.itemNotes = '';
  }

  closeItem(): void { this.selectedItem = null; }

  addToCart(): void {
    if (!this.selectedItem) return;
    this.cartService.add(this.selectedItem, this.itemQuantity, this.itemNotes);
    this.toast.show(`${this.selectedItem.name} adicionado ao carrinho!`);
    this.closeItem();
  }

  removeFav(item: MenuItem): void {
    this.favService.toggle(item);
    this.toast.show(`${item.name} removido dos favoritos`);
  }

  goToMenu(): void { this.router.navigate(['/menu']); }
}
