import { Product } from './../Model/product';
import { Component,inject } from '@angular/core';
import { ProductService } from '../Service/product-service';
@Component({
  selector: 'app-categories',
  standalone: false,
  styleUrl: './categories.css',
  templateUrl: './categories.html',
})
export class Categories {

private productService = inject(ProductService);

  categories: string[] = [
    'All',
    'Laptops',
    'Smartphones',
    'Accessories',
    'Gaming',
    'Home Appliances'
  ];

  selectedCategory: string = 'All';
  displayedProducts: Product[] = [];

  ngOnInit(): void {
    this.selectCategory('All');
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;

    if (category === 'All') {
      this.displayedProducts = this.productService.getProducts();
    } else {
      this.displayedProducts = this.productService.getProductsByCategory(category);
    }
  }
}
