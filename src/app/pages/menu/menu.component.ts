import { Component, OnInit } from '@angular/core';
import { MenuService } from '../../shared/services/menu.service';
import { CartService } from '../../shared/services/cart.service';
import { FavoritesService } from '../../shared/services/favorites.service';
import { ToastService } from '../../shared/services/toast.service';
import { MenuItem } from '../../shared/models/models';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent implements OnInit {
  allItems: MenuItem[] = [];
  selectedCategory = 'Todos';
  searchQuery = '';
  selectedItem: MenuItem | null = null;
  itemQuantity = 1;
  itemNotes = '';
  loading = true;

  categories = ['Todos', 'Hambúrgueres', 'Acompanhamentos', 'Bebidas', 'Sobremesas'];

  constructor(
    private menuService: MenuService,
    public cartService: CartService,
    public favService: FavoritesService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.menuService.getMenuItems().subscribe(items => {
      this.allItems = items.filter(i => i.available);
      this.loading = false;
    });
  }

  get filtered(): MenuItem[] {
    let items = this.allItems;
    if (this.selectedCategory !== 'Todos') {
      items = items.filter(i => i.category === this.selectedCategory);
    }
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      items = items.filter(i =>
        i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q)
      );
    }
    return items;
  }

  countByCategory(cat: string): number {
    if (cat === 'Todos') return this.allItems.length;
    return this.allItems.filter(i => i.category === cat).length;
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
