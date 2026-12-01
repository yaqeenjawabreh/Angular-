import { Router } from 'express';
import { Component, OnInit,inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ProductService } from '../services/productService';
import { Product } from '../model/product.model';
@Component({
  selector: 'app-product-details-component',
  standalone: false,
  styleUrl: './product-details-component.css',
  templateUrl: './product-details-component.html',
})
export class ProductDetailsComponent implements OnInit{
 ProductService =inject(ProductService);
id = 0;
 Product:Product | undefined;
  constructor(private route: ActivatedRoute) {}
  
  ngOnInit(): void {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
   this.Product = this.ProductService.getProductById(this.id);
  }


}
