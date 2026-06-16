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
  available: Order[] = [];
  delivering: Order[] = [];
  delivered: Order[] = [];
  user: User | null = null;
  todayDeliveries = 0;

  constructor(
    private orderService: OrderService,
    private authService: AuthService,
    private toast: ToastService
  ) {}

  ngOnInit(): void {
    this.authService.user$.subscribe(u => this.user = u);
    this.orderService.getAllOrders().subscribe(orders => {
      this.available = orders.filter(o => o.status === 'ready');
      this.delivering = orders.filter(o => o.status === 'delivering' && o.motoboyId === this.user?.uid);
      this.delivered = orders.filter(o => o.status === 'delivered' && o.motoboyId === this.user?.uid);
      this.todayDeliveries = this.delivered.length;
    });
  }

  async accept(order: Order): Promise<void> {
    await this.orderService.updateStatus(order.id!, 'delivering', { motoboyId: this.user?.uid });
    this.toast.show('Entrega aceita!');
  }

  async refuse(order: Order): Promise<void> {
    this.toast.show('Entrega recusada', 'info');
  }

  async finishDelivery(order: Order): Promise<void> {
    await this.orderService.updateStatus(order.id!, 'delivered');
    this.toast.show('Entrega concluída! 🎉');
  }

  formatTime(ts: any): string {
    if (!ts) return '';
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  itemNames(order: Order): string {
    return order.items.map(i => i.menuItem.name).join(', ');
  }
}
