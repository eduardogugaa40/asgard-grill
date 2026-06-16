import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

export interface Toast {
  message: string;
  type: 'success' | 'error' | 'info';
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private toast$ = new BehaviorSubject<Toast | null>(null);
  current$ = this.toast$.asObservable();

  show(message: string, type: Toast['type'] = 'success'): void {
    this.toast$.next({ message, type });
    setTimeout(() => this.toast$.next(null), 3000);
  }
}
