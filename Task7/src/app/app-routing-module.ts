import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { Home } from './home/home';
import { Products } from './products/products';
import { ProductDetails } from './product-details/product-details';
import { SpecialOffers } from './special-offers/special-offers';
import { Categories } from './categories/categories';
import { NotFound } from './not-found/not-found';
const routes: Routes = [
{path:'home',component:Home},
{path:'products',component:Products},
{path:'product/:id',component:ProductDetails},
{path:'special',component:SpecialOffers},
{path:'categories',component:Categories},
{path:'**',component:NotFound}
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
