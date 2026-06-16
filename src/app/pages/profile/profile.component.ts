import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../shared/services/auth.service';
import { ToastService } from '../../shared/services/toast.service';
import { User, Card } from '../../shared/models/models';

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

  // Card management
  showCardModal = false;
  cardForm = { number: '', holderName: '', expiry: '' };
  savingCard = false;
  deleteCardConfirm: Card | null = null;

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

  // ===== Card management =====

  get cards(): Card[] { return this.user?.cards || []; }

  openCardModal(): void {
    this.cardForm = { number: '', holderName: '', expiry: '' };
    this.showCardModal = true;
  }

  closeCardModal(): void { this.showCardModal = false; }

  detectBrand(number: string): Card['brand'] {
    const digits = number.replace(/\D/g, '');
    if (/^4/.test(digits)) return 'visa';
    if (/^5[1-5]/.test(digits)) return 'mastercard';
    if (/^3[47]/.test(digits)) return 'amex';
    if (/^(4011|4312|4389|4514|4573|6362|6363|650)/.test(digits)) return 'elo';
    return 'outro';
  }

  brandIcon(brand: Card['brand']): string {
    const map: any = { visa: 'credit_card', mastercard: 'credit_card', amex: 'credit_card', elo: 'credit_card', outro: 'credit_card' };
    return map[brand] || 'credit_card';
  }

  brandLabel(brand: Card['brand']): string {
    const map: any = { visa: 'Visa', mastercard: 'Mastercard', amex: 'American Express', elo: 'Elo', outro: 'Cartão' };
    return map[brand] || 'Cartão';
  }

  async saveCard(): Promise<void> {
    if (!this.user) return;
    const digits = this.cardForm.number.replace(/\D/g, '');
    if (digits.length < 13 || digits.length > 19) {
      this.toast.show('Número de cartão inválido', 'error');
      return;
    }
    if (!this.cardForm.holderName.trim()) {
      this.toast.show('Informe o nome do titular', 'error');
      return;
    }
    if (!/^\d{2}\/\d{2}$/.test(this.cardForm.expiry)) {
      this.toast.show('Validade deve estar no formato MM/AA', 'error');
      return;
    }
    this.savingCard = true;
    try {
      await this.authService.addCard(this.user.uid, {
        brand: this.detectBrand(digits),
        lastDigits: digits.slice(-4),
        holderName: this.cardForm.holderName.trim(),
        expiry: this.cardForm.expiry
      });
      this.toast.show('Cartão adicionado com sucesso!');
      this.closeCardModal();
    } catch {
      this.toast.show('Erro ao adicionar cartão', 'error');
    } finally {
      this.savingCard = false;
    }
  }

  confirmDeleteCard(card: Card): void { this.deleteCardConfirm = card; }

  async deleteCard(): Promise<void> {
    if (!this.user || !this.deleteCardConfirm) return;
    try {
      await this.authService.removeCard(this.user.uid, this.deleteCardConfirm.id);
      this.toast.show('Cartão removido');
      this.deleteCardConfirm = null;
    } catch {
      this.toast.show('Erro ao remover cartão', 'error');
    }
  }

  formatCardNumber(value: string): void {
    let digits = value.replace(/\D/g, '').slice(0, 19);
    let formatted = digits.replace(/(.{4})/g, '$1 ').trim();
    this.cardForm.number = formatted;
  }

  formatExpiry(value: string): void {
    let digits = value.replace(/\D/g, '').slice(0, 4);
    if (digits.length > 2) {
      digits = digits.slice(0, 2) + '/' + digits.slice(2);
    }
    this.cardForm.expiry = digits;
  }
}
