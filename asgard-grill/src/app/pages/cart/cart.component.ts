import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../shared/services/cart.service';
import { OrderService } from '../../shared/services/order.service';
import { AuthService } from '../../shared/services/auth.service';
import { ToastService } from '../../shared/services/toast.service';
import { User } from '../../shared/models/models';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  user: User | null = null;
  loading = false;

  constructor(
    public cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private toast: ToastService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.user$.subscribe(u => this.user = u);
  }

  updateQty(itemId: string, qty: number): void {
    this.cartService.updateQuantity(itemId, qty);
  }

  remove(itemId: string): void {
    this.cartService.remove(itemId);
  }

  async checkout(): Promise<void> {
    if (!this.user) {
      this.toast.show('Faça login para finalizar o pedido', 'error');
      this.router.navigate(['/login']);
      return;
    }
    if (this.cartService.items.length === 0) {
      this.toast.show('Seu carrinho está vazio', 'error');
      return;
    }
    this.loading = true;
    try {
      await this.orderService.createOrder({
        userId: this.user.uid,
        userName: this.user.name,
        userPhone: this.user.phone,
        items: this.cartService.items,
        total: this.cartService.total,
        address: this.user.address,
        status: 'pending',
        createdAt: new Date()
      });
      this.cartService.clear();
      this.toast.show('Pedido realizado com sucesso! 🎉');
      this.router.navigate(['/orders']);
    } catch {
      this.toast.show('Erro ao finalizar pedido', 'error');
    } finally {
      this.loading = false;
    }
  }
}
