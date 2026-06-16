import { Component, OnInit } from '@angular/core';
import { OrderService } from '../../shared/services/order.service';
import { Order } from '../../shared/models/models';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  orders: Order[] = [];
  loading = true;

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.orderService.getAllOrders().subscribe(orders => {
      this.orders = orders;
      this.loading = false;
    });
  }

  get totalRevenue(): number {
    return this.orders
      .filter(o => ['delivered', 'delivering', 'ready'].includes(o.status))
      .reduce((s, o) => s + o.total, 0);
  }

  get totalOrders(): number { return this.orders.length; }

  get avgTicket(): number {
    if (!this.totalOrders) return 0;
    return this.totalRevenue / this.totalOrders;
  }

  get activeOrders(): number {
    return this.orders.filter(o => ['pending','preparing','ready','delivering'].includes(o.status)).length;
  }

  get statusCounts(): { label: string; count: number; color: string }[] {
    const map: any = {
      pending: { label: 'Aguardando', color: '#94a3b8' },
      preparing: { label: 'Em Preparo', color: '#f97316' },
      ready: { label: 'Pronto', color: '#3b82f6' },
      delivering: { label: 'Em Entrega', color: '#a855f7' },
      delivered: { label: 'Entregue', color: '#22c55e' },
      cancelled: { label: 'Cancelado', color: '#ef4444' },
    };
    return Object.entries(map).map(([status, info]: any) => ({
      label: info.label,
      count: this.orders.filter(o => o.status === status).length,
      color: info.color,
    })).filter(x => x.count > 0);
  }

  get revenueByDay(): { day: string; value: number }[] {
    const days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
    return days.map((day, idx) => ({
      day,
      value: this.orders
        .filter(o => {
          if (!o.createdAt) return false;
          const d = o.createdAt.toDate ? o.createdAt.toDate() : new Date(o.createdAt);
          return d.getDay() === idx;
        })
        .reduce((s, o) => s + o.total, 0)
    }));
  }

  get recentOrders(): Order[] { return this.orders.slice(0, 5); }

  statusLabel(status: string): string {
    const map: any = { pending:'Aguardando', preparing:'Em Preparo', ready:'Pronto', delivering:'Em Entrega', delivered:'Entregue', cancelled:'Cancelado' };
    return map[status] || status;
  }

  statusClass(s: string): string {
    if (s === 'delivered') return 'green';
    if (s === 'delivering' || s === 'ready') return 'blue';
    if (s === 'cancelled') return 'red';
    return 'orange';
  }

  formatDate(ts: any): string {
    if (!ts) return '';
    const d = ts.toDate ? ts.toDate() : new Date(ts);
    return d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour:'2-digit', minute:'2-digit' });
  }

  get maxRevenue(): number {
    return Math.max(...this.revenueByDay.map(d => d.value), 1);
  }
}
