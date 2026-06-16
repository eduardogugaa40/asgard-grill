import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { AuthService } from '../../services/auth.service';
import { CartService } from '../../services/cart.service';
import { User } from '../../models/models';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.scss']
})
export class NavbarComponent implements OnInit, OnDestroy {
  user: User | null = null;
  cartCount = 0;
  private subs: Subscription[] = [];

  constructor(
    public router: Router,
    private authService: AuthService,
    public cartService: CartService
  ) {}

  ngOnInit(): void {
    this.subs.push(
      this.authService.user$.subscribe(u => this.user = u),
      this.cartService.cart$.subscribe(() => this.cartCount = this.cartService.count)
    );
  }

  ngOnDestroy(): void { this.subs.forEach(s => s.unsubscribe()); }

  async logout(): Promise<void> {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }

  isAdmin(): boolean { return this.user?.role === 'admin'; }
  isMotoboy(): boolean { return this.user?.role === 'motoboy'; }
}
