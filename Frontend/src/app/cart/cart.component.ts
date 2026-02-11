import { Component } from '@angular/core';
import {CartItem} from '../models/cartItem';
import {LoginService} from '../services/login.service';
import {CartService} from '../services/cart.service';
import {CurrencyPipe} from '@angular/common';
import {FormsModule} from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-cart',
  imports: [
    CurrencyPipe,
    FormsModule,
    RouterModule
  ],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  constructor(protected cart: CartService, protected accountService: LoginService) {
  }

  protected setCartAmount(item: CartItem, value: string) {
    item.amount = parseInt(value);
  }

}
