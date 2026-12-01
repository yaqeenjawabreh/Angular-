import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProductService } from '../services/productService';
import { Product } from '../model/product.model';

@Component({
  selector: 'app-home-component',
  standalone: false,
  styleUrl: './home-component.css',
  templateUrl: './home-component.html',
})
export class HomeComponent {
  count: number = 0;
  availableProducts: number = 0;
products:Product[] = [];
  constructor(private router:Router,private productService:ProductService ){
  this.products = this.productService.getProducts();
  this.productService.getProductCount().subscribe(([available, total]) => {
    this.count = total;
    this.availableProducts = available;
  });
  }
  goToProducts (){
    this.router.navigate(['/products']);
  }
  goToCategories(){
    this.router.navigate(['/categories'])
  }
}
