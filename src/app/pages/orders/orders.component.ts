import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../shared/services/order.service';
import { AuthService } from '../../shared/services/auth.service';
import { Order, User } from '../../shared/models/models';

@Component({
  selector: 'app-orders',
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.scss']
})
export class OrdersComponent implements OnInit {
  orders: Order[] = [];
  user: User | null = null;
  activeTab: 'active' | 'history' = 'active';
  loading = true;

  constructor(
    private orderService: OrderService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.authService.user$.subscribe(u => {
      this.user = u;
      if (u) {
        this.orderService.getUserOrders(u.uid).subscribe(orders => {
          this.orders = orders;
          this.loading = false;
        });
      }
    });
  }

  get activeOrders(): Order[] {
    return this.orders.filter(o => ['pending','preparing','ready','delivering'].includes(o.status));
  }

  get historyOrders(): Order[] {
    return this.orders.filter(o => ['delivered','cancelled'].includes(o.status));
  }

  statusLabel(status: string): string {
    const map: any = {
      pending: 'Aguardando',
      preparing: 'Em Preparo',
      ready: 'Pronto',
      delivering: 'Saiu para Entrega',
      delivered: 'Entregue',
      cancelled: 'Cancelado'
    };
    return map[status] || status;
  }

  statusClass(status: string): string {
    if (['delivering','ready'].includes(status)) return 'blue';
    if (status === 'delivered') return 'green';
    if (status === 'cancelled') return 'red';
    return 'orange';
  }

  formatDate(ts: any): string {
    if (!ts) return '';
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString('pt-BR') + ', ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  paymentLabel(method: string): string {
    const map: any = {
      pix: 'Pix',
      credit: 'Cartão de Crédito',
      debit: 'Cartão de Débito',
      cash: 'Dinheiro'
    };
    return map[method] || method;
  }

  paymentIcon(method: string): string {
    const map: any = {
      pix: 'qr_code_2',
      credit: 'credit_card',
      debit: 'credit_card',
      cash: 'payments'
    };
    return map[method] || 'payments';
  }
}
