import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { SpecialOffers } from './special-offers/special-offers';
import { ShoppingCart } from './shopping-cart/shopping-cart';
import { Checkout } from './checkout/checkout';
import { OrderConfirmation } from './order-confirmation/order-confirmation';
import { ProductManagement } from './product-management/product-management';
import { EditProduct } from './edit-product/edit-product';

const routes: Routes = [
  { path: '', component: Products },
  { path: 'products', component: Products },
  { path: 'product/:id', component: ProductDetails },
  { path: 'offers', component: SpecialOffers },
  { path: 'cart', component: ShoppingCart },
  { path: 'checkout', component: Checkout },
  { path: 'confirmation', component: OrderConfirmation },
  { path: 'manage', component: ProductManagement },
  { path: 'edit-product/:id', component: EditProduct }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
