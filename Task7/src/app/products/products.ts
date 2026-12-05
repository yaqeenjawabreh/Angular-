import { Product } from '../Model/product';
import { ProductService } from './../Service/product-service';
import { Component, inject } from '@angular/core';

@Component({
  selector: 'app-products',
  standalone: false,
  styleUrl: './products.css',
  templateUrl: './products.html',
})
export class Products {

  productService=inject(ProductService);
  products:Product[]=[];
 Products=this.productService.getProducts();
  
}
