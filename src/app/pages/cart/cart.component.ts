import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../../shared/services/cart.service';
import { OrderService } from '../../shared/services/order.service';
import { AuthService } from '../../shared/services/auth.service';
import { ToastService } from '../../shared/services/toast.service';
import { User, Order, Card } from '../../shared/models/models';

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent implements OnInit {
  user: User | null = null;
  loading = false;
  paymentMethod: Order['paymentMethod'] | null = null;
  selectedCardId: string | null = null;

  deliveryAddress = '';
  editingAddress = false;

  paymentOptions: { value: Order['paymentMethod']; label: string; icon: string; description: string }[] = [
    { value: 'pix', label: 'Pix', icon: 'qr_code_2', description: 'Pagamento instantâneo' },
    { value: 'credit', label: 'Cartão de Crédito', icon: 'credit_card', description: 'Pago na entrega (maquininha)' },
    { value: 'debit', label: 'Cartão de Débito', icon: 'credit_card', description: 'Pago na entrega (maquininha)' },
    { value: 'cash', label: 'Dinheiro', icon: 'payments', description: 'Pago na entrega' },
  ];

  constructor(
    public cartService: CartService,
    private orderService: OrderService,
    private authService: AuthService,
    private toast: ToastService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.user$.subscribe(u => {
      this.user = u;
      if (u && !this.deliveryAddress) {
        this.deliveryAddress = u.address;
      }
    });
  }

  get cards(): Card[] { return this.user?.cards || []; }

  get isCardPayment(): boolean {
    return this.paymentMethod === 'credit' || this.paymentMethod === 'debit';
  }

  updateQty(itemId: string, qty: number): void {
    this.cartService.updateQuantity(itemId, qty);
  }

  remove(itemId: string): void {
    this.cartService.remove(itemId);
  }

  selectPayment(method: Order['paymentMethod']): void {
    this.paymentMethod = method;
    if (!this.isCardPayment) this.selectedCardId = null;
  }

  selectCard(cardId: string): void {
    this.selectedCardId = cardId;
  }

  startEditAddress(): void { this.editingAddress = true; }

  confirmAddress(): void {
    if (!this.deliveryAddress.trim()) {
      this.toast.show('O endereço não pode ficar vazio', 'error');
      return;
    }
    this.editingAddress = false;
  }

  brandIcon(brand: Card['brand']): string {
    return 'credit_card';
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
    if (!this.deliveryAddress.trim()) {
      this.toast.show('Informe um endereço de entrega', 'error');
      return;
    }
    if (!this.paymentMethod) {
      this.toast.show('Selecione uma forma de pagamento', 'error');
      return;
    }
    if (this.isCardPayment && this.cards.length > 0 && !this.selectedCardId) {
      this.toast.show('Selecione um cartão ou cadastre um novo', 'error');
      return;
    }
    this.loading = true;
    try {
      const selectedCard = this.cards.find(c => c.id === this.selectedCardId);
      const orderData: Omit<Order, 'id'> = {
        userId: this.user.uid,
        userName: this.user.name,
        userPhone: this.user.phone,
        items: this.cartService.items,
        total: this.cartService.total,
        address: this.deliveryAddress.trim(),
        paymentMethod: this.paymentMethod,
        status: 'pending',
        createdAt: new Date()
      };
      if (selectedCard) orderData.cardLastDigits = selectedCard.lastDigits;

      await this.orderService.createOrder(orderData);
      this.cartService.clear();
      this.paymentMethod = null;
      this.selectedCardId = null;
      this.toast.show('Pedido realizado com sucesso! 🎉');
      this.router.navigate(['/orders']);
    } catch {
      this.toast.show('Erro ao finalizar pedido', 'error');
    } finally {
      this.loading = false;
    }
  }
}
