import{Product} from '../Model/product';
import { Injectable } from '@angular/core';
@Injectable({
    providedIn:'root'
})
export class ProductService {

 products:Product[]=[
 {name:"Laptop", description:"High-performance laptop", price:750, image:"/Laptop.jpg", isAvailable:true, discount:.15, id:1, category:"Laptops"},
  {name:"Smartphone", description:"Latest smartphone", price:450, image:"/Smartphone.jpg", isAvailable:true, discount:.5, id:2, category:"Smartphones"},
  {name:"Headphones", description:"Wireless headphones", price:80, image:"/Headphones.jpg", isAvailable:false, discount:0, id:3, category:"Accessories"},
  {name:"Smart Watch", description:"Smart fitness watch", price:120, image:"/SmartWatch.jpg", isAvailable:true, discount:.20, id:4, category:"Accessories"},
  {name:"Keyboard", description:"Mechanical keyboard", price:45, image:"/Keyboard.jpg", isAvailable:false, discount:0, id:5, category:"Accessories"},
  {name:"Tablet", description:"Tablet", price:300, image:"/Tablet.jpg", isAvailable:false, discount:.5, id:6, category:"Smartphones"},
  {name:"Gaming Mouse", description:"Gaming Mouse", price:45, image:"/Gaming Mouse.jpg", isAvailable:true, discount:.10, id:7, category:"Gaming"},
  {name:"Monitor", description:"Monitor", price:220, image:"/Monitor.jpg", isAvailable:false, discount:0, id:8,   category:"Home Appliances"},
  {name:"Printer", description:"Printer", price:150, image:"/Printer.jpg", isAvailable:true, discount:.5, id:9, category:"Home Appliances"},
  {name:"Router", description:"Router", price:80, image:"/Router.jpg", isAvailable:true, discount:0, id:10, category:"Home Appliances"},
  {name:"Camera", description:"Camera", price:500, image:"/Camera.jpg", isAvailable:true, discount:.15, id:11, category:"Accessories"},
  {name:"External Hard Drive", description:"External Hard Drive", price:100, image:"/ExternalHardDrive.jpg", isAvailable:false, discount:0, id:12, category:"Accessories"},
  {name:"Smart TV", description:"Smart TV", price:800, image:"/Smart TV.jpg", isAvailable:true, discount:.10, id:13, category:"Home Appliances"},
  {name:"Bluetooth Speaker", description:"Bluetooth Speaker", price:60, image:"/Bluetooth Speaker.jpg", isAvailable:true, discount:.5, id:14, category:"Accessories"},
  {name:"VR Headset", description:"VR Headset", price:300, image:"/VR Headset.jpg", isAvailable:false, discount:0, id:15, category:"Gaming"}
];
getProducts():Product[]{
    return this.products;
}

getProductById(id:number):Product|undefined{
return this.products.find(p=>p.id==id);
}

deleteProduct(id:number){
   const index=this.products.findIndex(p=>p.id==id);
    if(index!==-1){
        this.products.splice(index,1);
    }
}
 GetAvailableProducts():Product[]{
    return this.products.filter(p=>p.isAvailable==true);
 }

 getDiscountedProducts():Product[]{
    return this.products.filter(p=>p.discount>0);
 }
 getProductsByCategory(cat:string){
    return this.products.filter(p=>p.category==cat);
 }
}
