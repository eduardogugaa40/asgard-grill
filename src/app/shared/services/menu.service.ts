import { Injectable } from '@angular/core';
import { Firestore, collection, collectionData, doc, addDoc, updateDoc, deleteDoc, query, orderBy, serverTimestamp } from '@angular/fire/firestore';
import { Observable } from 'rxjs';
import { MenuItem } from '../models/models';

@Injectable({ providedIn: 'root' })
export class MenuService {
  constructor(private firestore: Firestore) {}

  getMenuItems(): Observable<MenuItem[]> {
    const q = query(collection(this.firestore, 'menu'), orderBy('createdAt', 'desc'));
    return collectionData(q, { idField: 'id' }) as Observable<MenuItem[]>;
  }

  async addMenuItem(item: MenuItem): Promise<void> {
    await addDoc(collection(this.firestore, 'menu'), {
      ...item,
      createdAt: serverTimestamp()
    });
  }

  async updateMenuItem(id: string, data: Partial<MenuItem>): Promise<void> {
    await updateDoc(doc(this.firestore, 'menu', id), data as any);
  }

  async deleteMenuItem(id: string): Promise<void> {
    await deleteDoc(doc(this.firestore, 'menu', id));
  }

  /**
   * Converte uma imagem do PC em uma string base64 (data URL), redimensionando
   * para caber no Firestore sem precisar do Firebase Storage (que agora exige plano pago).
   */
  uploadImage(file: File, _itemName: string): Promise<string> {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onerror = () => reject(new Error('Erro ao ler arquivo'));
      reader.onload = () => {
        const img = new Image();
        img.onerror = () => reject(new Error('Erro ao processar imagem'));
        img.onload = () => {
          const maxWidth = 800;
          const scale = Math.min(1, maxWidth / img.width);
          const canvas = document.createElement('canvas');
          canvas.width = img.width * scale;
          canvas.height = img.height * scale;
          const ctx = canvas.getContext('2d');
          if (!ctx) { reject(new Error('Canvas não suportado')); return; }
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
          // JPEG com qualidade reduzida para caber no limite de 1MB do Firestore
          const dataUrl = canvas.toDataURL('image/jpeg', 0.7);
          resolve(dataUrl);
        };
        img.src = reader.result as string;
      };
      reader.readAsDataURL(file);
    });
  }
}

