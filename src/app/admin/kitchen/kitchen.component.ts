import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../shared/services/order.service';
import { ToastService } from '../../shared/services/toast.service';
import { Order } from '../../shared/models/models';
import { combineLatest } from 'rxjs';

@Component({
  selector: 'app-kitchen',
  templateUrl: './kitchen.component.html',
  styleUrls: ['./kitchen.component.scss']
})
export class KitchenComponent implements OnInit {
  pending: Order[] = [];
  preparing: Order[] = [];
  ready: Order[] = [];
  now = new Date();

  constructor(private orderService: OrderService, private toast: ToastService) {}

  ngOnInit(): void {
    setInterval(() => this.now = new Date(), 1000);
    this.orderService.getAllOrders().subscribe(orders => {
      this.pending = orders.filter(o => o.status === 'pending');
      this.preparing = orders.filter(o => o.status === 'preparing');
      this.ready = orders.filter(o => o.status === 'ready');
    });
  }

  async startPreparing(order: Order): Promise<void> {
    await this.orderService.updateStatus(order.id!, 'preparing');
    this.toast.show(`Pedido #${order.id?.slice(-3)} em preparo!`);
  }

  async markReady(order: Order): Promise<void> {
    await this.orderService.updateStatus(order.id!, 'ready');
    this.toast.show(`Pedido #${order.id?.slice(-3)} pronto!`);
  }

  async conclude(order: Order): Promise<void> {
    await this.orderService.updateStatus(order.id!, 'delivering');
    this.toast.show(`Pedido #${order.id?.slice(-3)} saiu para entrega!`);
  }

  formatTime(ts: any): string {
    if (!ts) return '';
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' });
  }

  get timeString(): string {
    return this.now.toLocaleTimeString('pt-BR');
  }

  get dateString(): string {
    return this.now.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' });
  }
}
