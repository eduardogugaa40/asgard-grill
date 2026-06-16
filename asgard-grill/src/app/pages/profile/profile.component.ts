import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { ToastService } from '../../shared/services/toast.service';
import { User } from '../../shared/models/models';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.scss']
})
export class ProfileComponent implements OnInit {
  user: User | null = null;
  editing = false;
  editData: Partial<User> = {};
  loading = false;

  constructor(
    private authService: AuthService,
    private toast: ToastService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.authService.user$.subscribe(u => {
      this.user = u;
      if (u) this.editData = { name: u.name, phone: u.phone, cpf: u.cpf, address: u.address };
    });
  }

  startEdit(): void { this.editing = true; }
  cancelEdit(): void { this.editing = false; }

  async saveEdit(): Promise<void> {
    if (!this.user) return;
    this.loading = true;
    try {
      await this.authService.updateProfile(this.user.uid, this.editData);
      this.toast.show('Perfil atualizado com sucesso!');
      this.editing = false;
    } catch {
      this.toast.show('Erro ao atualizar perfil', 'error');
    } finally {
      this.loading = false;
    }
  }

  async logout(): Promise<void> {
    await this.authService.logout();
    this.router.navigate(['/login']);
  }

  get initials(): string {
    if (!this.user?.name) return '?';
    return this.user.name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2);
  }

  isAdmin(): boolean { return this.user?.role === 'admin'; }
}
