import { ProductDetails } from './../product-details/product-details';
import { Component,inject } from '@angular/core';
import{ProductService} from '../Service/product-service';
@Component({
  selector: 'app-home',
  standalone: false,
  styleUrl: './home.css',
  templateUrl: './home.html',
})
export class Home {
productsService=inject(ProductService);
products=this.productsService.getProducts();
avilabelProducts=this.productsService.GetAvailableProducts();
discaontProducts=this.productsService.getDiscountedProducts();

}
