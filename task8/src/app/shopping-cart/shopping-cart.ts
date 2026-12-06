import { Component, inject } from '@angular/core';
import { CartService } from '../Service/cart-service';

@Component({
  selector: 'app-shopping-cart',
  standalone: false,
  styleUrl: './shopping-cart.css',
  templateUrl: './shopping-cart.html',
})
export class ShoppingCart {
  cartService = inject(CartService);
}
