import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { ToastService } from '../../shared/services/toast.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.scss']
})
export class RegisterComponent {
  name = '';
  email = '';
  phone = '';
  cpf = '';
  address = '';
  password = '';
  confirmPassword = '';
  loading = false;

  constructor(
    private authService: AuthService,
    private router: Router,
    private toast: ToastService
  ) {}

  async register(): Promise<void> {
    if (!this.name || !this.email || !this.password || !this.phone || !this.cpf || !this.address) {
      this.toast.show('Preencha todos os campos obrigatórios', 'error');
      return;
    }
    if (this.password !== this.confirmPassword) {
      this.toast.show('As senhas não coincidem', 'error');
      return;
    }
    if (this.password.length < 6) {
      this.toast.show('Senha deve ter no mínimo 6 caracteres', 'error');
      return;
    }
    this.loading = true;
    try {
      await this.authService.register({
        name: this.name, email: this.email, password: this.password,
        phone: this.phone, cpf: this.cpf, address: this.address
      });
      this.toast.show('Conta criada com sucesso!');
      this.router.navigate(['/home']);
    } catch (e: any) {
      if (e.code === 'auth/email-already-in-use') {
        this.toast.show('Email já cadastrado', 'error');
      } else {
        this.toast.show('Erro ao criar conta', 'error');
      }
    } finally {
      this.loading = false;
    }
  }
}
