import { Component, inject, signal } from '@angular/core';
import { CartService } from './Service/cart-service';

@Component({
  selector: 'app-root',
  standalone: false,
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('task9');
  cartService = inject(CartService);
}
