import { Observable ,of} from 'rxjs';
import { Product } from './../model/product.model';
import { Injectable } from '@angular/core';


@Injectable({
  providedIn: 'root'
})
export class ProductService {

products:Product[]=[
  {name:"Laptop", description:"High-performance laptop", price:750, img:"/Laptop.jpg", isAvailable:true, discount:15, id:1, category:"Electronics"},
  {name:"Smartphone", description:"Latest smartphone", price:450, img:"/Smartphone.jpg", isAvailable:true, discount:5, id:2, category:"Electronics"},
  {name:"Headphones", description:"Wireless headphones", price:80, img:"/Headphones.jpg", isAvailable:false, discount:0, id:3, category:"Accessories"},
  {name:"Smart Watch", description:"Smart fitness watch", price:120, img:"/SmartWatch.jpg", isAvailable:true, discount:20, id:4, category:"Accessories"},
  {name:"Keyboard", description:"Mechanical keyboard", price:45, img:"/Keyboard.jpg", isAvailable:false, discount:0, id:5, category:"Accessories"},
  {name:"Tablet", description:"Tablet", price:300, img:"/Tablet.jpg", isAvailable:false, discount:5, id:6, category:"Electronics"},
  {name:"Gaming Mouse", description:"Gaming Mouse", price:45, img:"/Gaming Mouse.jpg", isAvailable:true, discount:10, id:7, category:"Accessories"},
  {name:"Monitor", description:"Monitor", price:220, img:"/Monitor.jpg", isAvailable:false, discount:0, id:8,   category:"Electronics"}
] 

getProducts(){
  return this.products;
}

getProductById(id:number){
  return this.products.find(product => product.id === id);  
}

addProduct(product: Product) {
  this.products.push(product);    
}
updateProduct(id: number, updatedProduct: Product) {
  const index = this.products.findIndex(product => product.id === id);
  if (index !== -1) {
    this.products[index] = updatedProduct;
  } 
}

deleteProduct(id: number) {
 this.products = this.products.filter(product => product.id !== id);
}

getProductsObservable(): Observable<Product[]> {
  return of(this.products);
  }

 

getProductCount():Observable<[number, number]> {
  let availableCount = 0;

    for (const product of this.products) {
      if (product.isAvailable) {
        availableCount++;
      }
    }

    return of([availableCount, this.products.length]);
  }
}