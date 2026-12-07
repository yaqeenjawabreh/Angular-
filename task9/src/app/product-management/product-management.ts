import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../Service/product-service';
import { Product } from '../Models/product';

@Component({
  selector: 'app-product-management',
  standalone: false,
  styleUrl: './product-management.css',
  templateUrl: './product-management.html',
})
export class ProductManagement implements OnInit {
  private productService = inject(ProductService);

  products = signal<Product[]>([]);
  message = signal('');

  ngOnInit() {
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
  }

  deleteProduct(product: Product) {
    if (confirm('Are you sure you want to delete ' + product.title + '?')) {
      this.productService.deleteProduct(product.id).subscribe(data => {
        this.message.set(data.title + ' was deleted successfully');
        this.products.set(this.products().filter(p => p.id != product.id));
      });
    }
  }
}
