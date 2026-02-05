
import { Routes } from '@angular/router';
import { ProductDetails, ProductDetails as ProductDetailsComponent } from '../product-details/product-details';
import { ProductList } from '../product-list/product-list';

export const routes: Routes = [
  { path: 'products/:categoryId', component: ProductList },
  { path: 'product/:categoryId/:productId', component: ProductDetails },
  { path: '', redirectTo: 'products/1', pathMatch: 'full' }
];
