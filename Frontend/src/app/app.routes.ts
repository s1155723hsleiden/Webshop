import { Routes } from '@angular/router';
import { ArmbandListComponent } from './armband-list/armband-list.component';
import { CartComponent } from './cart/cart.component';
import { LoginComponent } from './auth/login/login';
import { RegisterComponent} from './auth/register/register';
import { PayCheckoutComponent} from './pay-checkout/pay-checkout.component';
import {OrderListComponent} from './order-list/order-list.component';
import {HomeComponent} from './home/home.component';
import {ProfileComponent} from './profile/profile';


export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'home', component: HomeComponent },
  { path: 'armbanden', component: ArmbandListComponent },
  { path: 'cart', component: CartComponent },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'checkout', component: PayCheckoutComponent },
  { path: 'orders', component: OrderListComponent },
  { path: 'profile', component: ProfileComponent },
];
