import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../shared/services/order.service';
import { AuthService } from '../../shared/services/auth.service';
import { ToastService } from '../../shared/services/toast.service';
import { Order, User } from '../../shared/models/models';

@Component({
  selector: 'app-delivery-panel',
  templateUrl: './delivery-panel.component.html',
  styleUrls: ['./delivery-panel.component.scss']
})
export class DeliveryPanelComponent implements OnInit {
  available: Order[] = [];    // prontos na cozinha, aguardando motoboy
  delivering: Order[] = [];   // este motoboy está carregando agora
  delivered: Order[] = [];    // entregues por este motoboy (histórico)
  user: User | null = null;
  activeTab: 'available' | 'history' = 'available';

  constructor(
    private orderService: OrderService,
    private authService: AuthService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.authService.user$.subscribe(u => {
      this.user = u;
      if (u) this.loadOrders(u.uid);
    });
  }

  loadOrders(uid: string): void {
    this.orderService.getAllOrders().subscribe(orders => {
      this.available = orders.filter(o => o.status === 'ready');
      this.delivering = orders.filter(o => o.status === 'delivering' && o.motoboyId === uid);
      this.delivered  = orders.filter(o => o.status === 'delivered'  && o.motoboyId === uid);
    });
  }

  // Entregas feitas hoje
  get todayCount(): number {
    const today = new Date();
    return this.delivered.filter(o => {
      const d = o.createdAt?.toDate ? o.createdAt.toDate() : new Date(o.createdAt);
      return d.toDateString() === today.toDateString();
    }).length;
  }

  // Total de entregas (histórico completo)
  get totalCount(): number {
    return this.delivered.length;
  }

  // Em rota agora
  get currentCount(): number {
    return this.delivering.length;
  }

  async accept(order: Order): Promise<void> {
    if (!this.user) return;
    await this.orderService.updateStatus(order.id!, 'delivering', { motoboyId: this.user.uid });
    this.toast.show('Entrega aceita! Bora lá 🏍️');
  }

  async refuse(order: Order): Promise<void> {
    this.toast.show('Entrega recusada', 'info');
  }

  async finishDelivery(order: Order): Promise<void> {
    if (!this.user) return;
    // Mantém o motoboyId ao marcar como entregue
    await this.orderService.updateStatus(order.id!, 'delivered', { motoboyId: this.user.uid });
    this.toast.show('Entrega concluída! 🎉');
  }

  formatTime(ts: any): string {
    if (!ts) return '';
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  formatDate(ts: any): string {
    if (!ts) return '';
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString('pt-BR') + ' às ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  itemNames(order: Order): string {
    return order.items.map(i => i.menuItem.name).join(', ');
  }

  paymentLabel(method: string): string {
    const map: any = { pix: 'Pix', credit: 'Cartão de Crédito', debit: 'Cartão de Débito', cash: 'Dinheiro' };
    return map[method] || method;
  }

  paymentIcon(method: string): string {
    const map: any = { pix: 'qr_code_2', credit: 'credit_card', debit: 'credit_card', cash: 'payments' };
    return map[method] || 'payments';
  }
}
