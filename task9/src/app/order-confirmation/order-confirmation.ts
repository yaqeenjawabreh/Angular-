import { Component, inject } from '@angular/core';
import { CartService } from '../Service/cart-service';

@Component({
  selector: 'app-order-confirmation',
  standalone: false,
  styleUrl: './order-confirmation.css',
  templateUrl: './order-confirmation.html',
})
export class OrderConfirmation {
  cartService = inject(CartService);
  order = this.cartService.lastOrder;
}
