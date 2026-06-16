export interface Card {
  id: string;
  brand: 'visa' | 'mastercard' | 'elo' | 'amex' | 'outro';
  lastDigits: string;
  holderName: string;
  expiry: string;
}

export interface User {
  uid: string;
  name: string;
  email: string;
  phone: string;
  cpf: string;
  address: string;
  role: 'admin' | 'customer' | 'motoboy';
  createdAt: any;
  cards?: Card[];
}

export interface MenuItem {
  id?: string;
  name: string;
  category: 'Hambúrgueres' | 'Acompanhamentos' | 'Bebidas' | 'Sobremesas';
  description: string;
  price: number;
  originalPrice?: number;
  prepTime: string;
  tag?: string;
  imageUrl: string;
  rating: number;
  reviews: number;
  available: boolean;
  createdAt?: any;
}

export interface CartItem {
  menuItem: MenuItem;
  quantity: number;
  notes?: string;
}

export interface Order {
  id?: string;
  userId: string;
  userName: string;
  userPhone: string;
  items: CartItem[];
  total: number;
  address: string;
  paymentMethod: 'pix' | 'credit' | 'debit' | 'cash';
  cardLastDigits?: string;
  status: 'pending' | 'preparing' | 'ready' | 'delivering' | 'delivered' | 'cancelled';
  motoboyId?: string;
  createdAt: any;
}
