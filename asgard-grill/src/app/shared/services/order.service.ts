import { Injectable } from '@angular/core';
import { Firestore, collection, collectionData, doc, addDoc, updateDoc, query, where, orderBy, serverTimestamp } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { Order } from '../models/models';

@Injectable({ providedIn: 'root' })
export class OrderService {
  constructor(private firestore: Firestore) {}

  getAllOrders(): Observable<Order[]> {
    const q = query(collection(this.firestore, 'orders'), orderBy('createdAt', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<Order[]>;
  }

  getUserOrders(userId: string): Observable<Order[]> {
    const q = query(
      collection(this.firestore, 'orders'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    );
    return collectionData(q, { idField: 'id' }) as Observable<Order[]>;
  }

  getOrdersByStatus(status: string): Observable<Order[]> {
    const q = query(
      collection(this.firestore, 'orders'),
      where('status', '==', status),
      orderBy('createdAt', 'desc')
    );
    return collectionData(q, { idField: 'id' }) as Observable<Order[]>;
  }

  getReadyOrders(): Observable<Order[]> {
    const q = query(
      collection(this.firestore, 'orders'),
      where('status', 'in', ['ready']),
      orderBy('createdAt', 'desc')
    );
    return collectionData(q, { idField: 'id' }) as Observable<Order[]>;
  }

  async createOrder(order: Omit<Order, 'id'>): Promise<string> {
    const ref = await addDoc(collection(this.firestore, 'orders'), {
      ...order,
      createdAt: serverTimestamp()
    });
    return ref.id;
  }

  async updateStatus(orderId: string, status: Order['status'], extra?: Partial<Order>): Promise<void> {
    await updateDoc(doc(this.firestore, 'orders', orderId), { status, ...extra } as any);
  }
}
