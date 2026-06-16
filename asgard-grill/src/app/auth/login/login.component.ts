import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { ToastService } from '../../shared/services/toast.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  email = '';
  password = '';
  loading = false;
  showPassword = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private toast: ToastService
  ) {}

  async login(): Promise<void> {
    if (!this.email || !this.password) {
      this.toast.show('Preencha todos os campos', 'error');
      return;
    }
    this.loading = true;
    try {
      const user = await this.authService.login(this.email, this.password);
      if (user?.role === 'admin') {
        this.router.navigate(['/admin/dashboard']);
      } else if (user?.role === 'motoboy') {
        this.router.navigate(['/admin/delivery']);
      } else {
        this.router.navigate(['/home']);
      }
    } catch (e: any) {
      this.toast.show('Email ou senha incorretos', 'error');
    } finally {
      this.loading = false;
    }
  }
}
