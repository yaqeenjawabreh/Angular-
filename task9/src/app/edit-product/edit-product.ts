import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../Service/product-service';
import { Product } from '../Models/product';

@Component({
  selector: 'app-edit-product',
  standalone: false,
  styleUrl: './edit-product.css',
  templateUrl: './edit-product.html',
})
export class EditProduct {
  productService = inject(ProductService);
  route = inject(ActivatedRoute);

  id = 0;
  product = signal<Product | undefined>(undefined);
  updatedProduct = signal<Product | undefined>(undefined);
  message = signal('');

  ngOnInit(): void {
    // GET the product before updating
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.productService.getProduct(this.id).subscribe(data => this.product.set(data));
  }

  updateProduct(product: Product) {
    // PUT the new information
    this.productService.updateProduct(this.id, product).subscribe(data => {
      this.message.set('Product updated successfully');
      this.updatedProduct.set(data);
    });
  }
}
