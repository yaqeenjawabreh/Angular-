import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { CartService } from '../Service/cart-service';
import { Order } from '../Models/order';

@Component({
  selector: 'app-checkout',
  standalone: false,
  styleUrl: './checkout.css',
  templateUrl: './checkout.html',
})
export class Checkout {
  cartService = inject(CartService);
  router = inject(Router);

  customerName = '';
  email = '';
  phone = '';
  address = '';
  errorMessage = '';

  placeOrder() {
    if (this.cartService.items.length == 0) {
      this.errorMessage = 'Your cart is empty';
      return;
    }
    if (this.customerName == '' || this.email == '' || this.phone == '' || this.address == '') {
      this.errorMessage = 'Please fill in all fields';
      return;
    }

    const order: Order = {
      id: 0,
      customerName: this.customerName,
      email: this.email,
      phone: this.phone,
      address: this.address,
      products: this.cartService.items,
      total: this.cartService.getTotal()
    };

    this.cartService.sendOrder(order).subscribe(data => {
      order.id = data.id; // order ID from the API
      this.cartService.lastOrder = order;
      this.cartService.clearCart();
      this.router.navigate(['/confirmation']);
    });
  }
}
