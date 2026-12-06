import { CartItem } from './cart-item';

export interface Order {
  id: number; // order ID returned by the API
  customerName: string;
  email: string;
  phone: string;
  address: string;
  products: CartItem[];
  total: number;
}
