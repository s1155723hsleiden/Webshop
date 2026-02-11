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
    if (!this.isInCart(product.id)) {
      this.cart.push({ amount: amount, product: product });
    } else {
      console.warn('Product "' + product.name + '" is already in cart');
    }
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

  public clearCart(): void {
    this.cart = [];
  }

  public placeOrder(): Promise<boolean> {
    let data: { id: number, amount: number }[] = [];
    this.cart.forEach(x => {
      data.push({
        id: x.product.id,
        amount: x.amount,
      });
    });
    return new Promise<boolean>((resolve) => {
      this.httpClient.post<{ email: string, token: string }>(environment.apiUrl + '/orders', data, {
        headers: {
          Authorization: this.accountService.token ?? '',
        }
      }).subscribe({
        next: () => {
          resolve(true);
          this.clearCart();
        },
        error: () => {
          resolve(false);
        },
      });
    });

  }

  getCart() {
    return this.cart;
  }
}
