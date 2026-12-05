import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../Service/product-service';
import { Product } from '../Model/product';
@Component({
  selector: 'app-product-details',
  standalone: false,
  styleUrl: './product-details.css',
  templateUrl: './product-details.html',
})
export class ProductDetails {
  productService=inject(ProductService);
  products=this.productService.getProducts();
  product:Product|undefined;
  id=0;
constructor(router:ActivatedRoute){
  this.id=Number(router.snapshot.paramMap.get('id'));
  this.product=this.productService.getProductById(this.id);
}
}
