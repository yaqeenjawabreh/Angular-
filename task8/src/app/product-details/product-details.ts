import { ProductService } from './../Service/product-service';
import { Component, inject, signal } from '@angular/core';
import { Product } from '../Models/product';
import { ActivatedRoute } from '@angular/router';
import { CartService } from '../Service/cart-service';

@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  ProductService = inject(ProductService);
  cartService = inject(CartService);
  route = inject(ActivatedRoute);

  id = 0;
  product = signal<Product | undefined>(undefined);
  quantity = 1;
  message = '';

  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.ProductService.getProduct(this.id).subscribe(data => this.product.set(data));
  }

  priceAfterDiscount(product: Product): number {
    const discount = product.discountPercentage ?? 0;
    return product.price - (product.price * discount) / 100;
  }

  Increase() {
    this.quantity++;
  }

  Decrease() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart(product: Product) {
    this.cartService.addToCart(product, this.quantity);
    this.message = 'Added to cart!';
  }
}
