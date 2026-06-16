import { Component, OnInit } from '@angular/core';
import { MenuService } from '../../shared/services/menu.service';
import { ToastService } from '../../shared/services/toast.service';
import { MenuItem } from '../../shared/models/models';

@Component({
  selector: 'app-manage-menu',
  templateUrl: './manage-menu.component.html',
  styleUrls: ['./manage-menu.component.scss']
})
export class ManageMenuComponent implements OnInit {
  items: MenuItem[] = [];
  selectedCategory = 'Todos';
  categories = ['Todos', 'Hambúrgueres', 'Acompanhamentos', 'Bebidas', 'Sobremesas'];
  loading = true;
  showModal = false;
  editingItem: MenuItem | null = null;
  deleteConfirm: MenuItem | null = null;
  imagePreview: string | null = null;
  imageFile: File | null = null;
  saving = false;

  form: Partial<MenuItem> = this.emptyForm();

  constructor(private menuService: MenuService, private toast: ToastService) {}

  ngOnInit(): void {
    this.menuService.getMenuItems().subscribe(items => {
      this.items = items;
      this.loading = false;
    });
  }

  emptyForm(): Partial<MenuItem> {
    return {
      name: '', category: 'Hambúrgueres', description: '', price: 0,
      originalPrice: undefined, prepTime: '', tag: '', imageUrl: '',
      rating: 5, reviews: 0, available: true
    };
  }

  get filtered(): MenuItem[] {
    if (this.selectedCategory === 'Todos') return this.items;
    return this.items.filter(i => i.category === this.selectedCategory);
  }

  countCat(cat: string): number {
    if (cat === 'Todos') return this.items.length;
    return this.items.filter(i => i.category === cat).length;
  }

  openNew(): void {
    this.editingItem = null;
    this.form = this.emptyForm();
    this.imagePreview = null;
    this.imageFile = null;
    this.showModal = true;
  }

  openEdit(item: MenuItem): void {
    this.editingItem = item;
    this.form = { ...item };
    this.imagePreview = item.imageUrl || null;
    this.imageFile = null;
    this.showModal = true;
  }

  closeModal(): void {
    this.showModal = false;
    this.editingItem = null;
    this.imagePreview = null;
    this.imageFile = null;
  }

  onImageChange(e: Event): void {
    const file = (e.target as HTMLInputElement).files?.[0];
    if (!file) return;
    this.imageFile = file;
    const reader = new FileReader();
    reader.onload = (ev) => this.imagePreview = ev.target?.result as string;
    reader.readAsDataURL(file);
  }

  async save(): Promise<void> {
    if (!this.form.name || !this.form.price) {
      this.toast.show('Nome e preço são obrigatórios', 'error');
      return;
    }
    this.saving = true;
    try {
      let imageUrl = this.form.imageUrl || '';
      if (this.imageFile) {
        imageUrl = await this.menuService.uploadImage(this.imageFile, this.form.name!);
      }
      const item: MenuItem = {
        name: this.form.name!,
        category: this.form.category!,
        description: this.form.description || '',
        price: Number(this.form.price),
        originalPrice: this.form.originalPrice ? Number(this.form.originalPrice) : undefined,
        prepTime: this.form.prepTime || '',
        tag: this.form.tag || '',
        imageUrl,
        rating: Number(this.form.rating) || 5,
        reviews: Number(this.form.reviews) || 0,
        available: this.form.available !== false
      };
      if (this.editingItem?.id) {
        await this.menuService.updateMenuItem(this.editingItem.id, item);
        this.toast.show('Item atualizado!');
      } else {
        await this.menuService.addMenuItem(item);
        this.toast.show('Item adicionado ao cardápio!');
      }
      this.closeModal();
    } catch (e) {
      this.toast.show('Erro ao salvar item', 'error');
      console.error(e);
    } finally {
      this.saving = false;
    }
  }

  confirmDelete(item: MenuItem): void { this.deleteConfirm = item; }

  async doDelete(): Promise<void> {
    if (!this.deleteConfirm?.id) return;
    try {
      await this.menuService.deleteMenuItem(this.deleteConfirm.id);
      this.toast.show('Item removido do cardápio');
      this.deleteConfirm = null;
    } catch {
      this.toast.show('Erro ao remover item', 'error');
    }
  }

  async toggleAvailable(item: MenuItem): Promise<void> {
    await this.menuService.updateMenuItem(item.id!, { available: !item.available });
    this.toast.show(item.available ? 'Item desativado' : 'Item ativado');
  }
}
