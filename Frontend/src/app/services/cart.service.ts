import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';
import {LoginService} from './login.service';
import {CartItem} from '../models/cartItem';
import {ArmbandItemModel} from '../models/ArmbandItem.model';

@Injectable({
  providedIn: 'root'
})
export class CartService {

  private httpClient: HttpClient = inject(HttpClient);
  private accountService: LoginService = inject(LoginService);

  public cart: CartItem[] = []

  public get totalPrice(): number {
    let price: number = 0;

    this.cart.forEach(x => {
      price += x.product.price * x.amount;
    });

    return price;
  }


  public addToCart(product: ArmbandItemModel, amount = 1): void {
    const existingItem = this.cart.find(x => x.product.id === product.id);

    if (existingItem) {
      existingItem.amount += amount;
    } else {
      this.cart.push({ amount, product });
    }

    // Force Angular detectie vriendelijk update
    this.cart = [...this.cart];
  }

  public isInCart(productId: number): boolean {
    let found: boolean = false;
    this.cart.forEach(x => {
      if (x.product.id == productId) {
        found = true;
      }
    });
    return found;
  }

  public removeFromCart(productId: number): void {
    let newCart: CartItem[] = [];
    this.cart.forEach(x => {
      if (x.product.id !== productId) {
        newCart.push(x);
      }
    });
    this.cart = newCart;
  }

  get cartCount(): number {
    return this.cart.reduce((sum, item) => sum + item.amount, 0);
  }

  clearCart(): void {
    this.cart = [];
  }
}
