import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Product } from '../Models/product';
import { CartItem } from '../Models/cart-item';
import { Order } from '../Models/order';

@Injectable({
  providedIn: 'root'
})
export class CartService {
  private http = inject(HttpClient);

  items: CartItem[] = [];
  lastOrder: Order | undefined;

  addToCart(product: Product, quantity: number) {
    const item = this.items.find(i => i.id == product.id);

    if (item) {
      item.quantity = item.quantity + quantity;
    } else {
      const discount = product.discountPercentage ?? 0;
      this.items.push({
        id: product.id,
        title: product.title,
        thumbnail: product.thumbnail,
        price: product.price - (product.price * discount) / 100,
        quantity: quantity
      });
    }
  }

  removeFromCart(id: number) {
    const index = this.items.findIndex(i => i.id == id);
    if (index !== -1) {
      this.items.splice(index, 1);
    }
  }

  getTotal(): number {
    let total = 0;
    for (const item of this.items) {
      total = total + item.price * item.quantity;
    }
    return total;
  }

  clearCart() {
    this.items = [];
  }

  // POST: send the order to the API
  sendOrder(order: Order) {
    const body = {
      userId: 1,
      products: order.products,
      customerName: order.customerName,
      email: order.email,
      phone: order.phone,
      address: order.address,
      total: order.total
    };
    return this.http.post<{ id: number }>('https://dummyjson.com/carts/add', body);
  }
}
