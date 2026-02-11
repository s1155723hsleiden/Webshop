import { Routes } from '@angular/router';
import { ArmbandListComponent } from './armband-list/armband-list.component';
import { CartComponent } from './cart/cart.component';
import { LoginComponent } from './login/login.component';
import {ArmbandDetailComponent} from './armband-detail/armband-detail.component';
import {PayCheckoutComponent} from './pay-checkout/pay-checkout.component';
import {OrderListComponent} from './order-list/order-list.component';


export const routes: Routes = [
  { path: 'home', component: ArmbandDetailComponent },
  { path: 'armbanden', component: ArmbandListComponent },
  { path: 'cart', component: CartComponent },
  { path: 'login', component: LoginComponent },
  { path: 'detail', component: ArmbandDetailComponent },
  { path: 'armbanden/:id', component: ArmbandDetailComponent },
  { path: 'checkout', component: PayCheckoutComponent },
  { path: 'orders', component: OrderListComponent }
];
