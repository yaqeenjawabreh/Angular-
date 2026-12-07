import { Product } from './../Models/product';
import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../Service/product-service';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products implements OnInit {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);

  categories: string[] = ['all', 'laptops', 'smartphones', 'tablets', 'mobile-accessories'];
  selectedCategory: string = 'all';

  ngOnInit() {
    this.selectCategory('all');
  }

  selectCategory(category: string) {
    this.selectedCategory = category;

    if (category == 'all') {
      this.productService.getProducts().subscribe(data => {
        this.products.set(
          data.products.filter(product =>
            product.category === 'laptops' ||
            product.category === 'smartphones' ||
            product.category === 'tablets' ||
            product.category === 'mobile-accessories'
          )
        );
      });
    } else {
      this.productService.getProductsByCategory(category).subscribe(data => {
        this.products.set(data.products);
      });
    }
  }
}
