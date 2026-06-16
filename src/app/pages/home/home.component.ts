import { Component, OnInit } from '@angular/core';
import { MenuService } from '../../shared/services/menu.service';
import { CartService } from '../../shared/services/cart.service';
import { FavoritesService } from '../../shared/services/favorites.service';
import { ToastService } from '../../shared/services/toast.service';
import { MenuItem } from '../../shared/models/models';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {
  popularItems: MenuItem[] = [];
  searchQuery = '';
  selectedItem: MenuItem | null = null;
  itemQuantity = 1;
  itemNotes = '';
  loading = true;

  constructor(
    private menuService: MenuService,
    public cartService: CartService,
    public favService: FavoritesService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.menuService.getMenuItems().subscribe(items => {
      this.popularItems = items.filter(i => i.available).slice(0, 6);
      this.loading = false;
    });
  }

  get filtered(): MenuItem[] {
    if (!this.searchQuery) return this.popularItems;
    const q = this.searchQuery.toLowerCase();
    return this.popularItems.filter(i =>
      i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
    );
  }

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

  toggleFav(item: MenuItem, e: Event): void {
    e.stopPropagation();
    this.favService.toggle(item);
  }

  quickAdd(item: MenuItem, e: Event): void {
    e.stopPropagation();
    this.cartService.add(item, 1);
    this.toast.show(`${item.name} adicionado ao carrinho!`);
  }

  getDiscount(item: MenuItem): number {
    if (!item.originalPrice || item.originalPrice <= item.price) return 0;
    return Math.round((1 - item.price / item.originalPrice) * 100);
  }
}
