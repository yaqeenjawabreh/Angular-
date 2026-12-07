import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../Service/product-service';
import { Product } from '../Models/product';

@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers implements OnInit {
  private productService = inject(ProductService);

  offers = signal<Product[]>([]);

  ngOnInit() {
    this.productService.getProducts().subscribe(data => {
      // electronics with discount 10% or more
      this.offers.set(
        data.products.filter(product =>
          (product.category === 'laptops' ||
            product.category === 'smartphones' ||
            product.category === 'tablets' ||
            product.category === 'mobile-accessories') &&
          (product.discountPercentage ?? 0) >= 10
        )
      );
    });
  }

  priceAfterDiscount(product: Product): number {
    const discount = product.discountPercentage ?? 0;
    return product.price - (product.price * discount) / 100;
  }
}
