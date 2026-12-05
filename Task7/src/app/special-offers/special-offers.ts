import { Products } from './../products/products';
import { Component ,inject} from '@angular/core';
import { ProductService } from '../Service/product-service';
import { Product } from '../Model/product';
@Component({
  selector: 'app-special-offers',
  standalone: false,
  styleUrl: './special-offers.css',
  templateUrl: './special-offers.html',
})
export class SpecialOffers {

  productService=inject(ProductService);
  products:Product[]|undefined;
  Products=this.productService.getDiscountedProducts();
}
