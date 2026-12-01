import { Component ,inject} from '@angular/core';
import { ProductService } from '../services/productService';
import { Product } from '../model/product.model';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-add-product-component',
  standalone: false,
  styleUrl: './add-product-component.css',
  templateUrl: './add-product-component.html',
})
export class AddProductComponent {

  productService = inject(ProductService);
  router = inject(Router);
  product:Product={
    id:0,
    name:'',
    description:'',
    price:0,
    img:'',
    isAvailable:true,
    discount:0,
    category:''
  };
  addProduct() {
    this.product!.id = this.productService.getProducts().length + 1; 
    this.productService.addProduct(this.product!);
  }
goBack() {
    this.router.navigate(['/products']);
  }
}
