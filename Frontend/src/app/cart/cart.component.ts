import { Component, inject } from '@angular/core';
import { Router, RouterModule } from '@angular/router';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CartService } from '../services/cart.service';
import { LoginService } from '../services/login.service';
import { CartItem } from '../models/cartItem';

@Component({
  selector: 'app-cart',
  standalone: true,
  imports: [CommonModule, CurrencyPipe, FormsModule, RouterModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {
  private router = inject(Router);
  protected cart = inject(CartService);
  protected accountService = inject(LoginService);

  protected setCartAmount(item: CartItem, value: any) {
    const amount = parseInt(value, 10);
    if (!isNaN(amount) && amount > 0) {
      item.amount = amount;
    }
  }

  bestellingPlaatsen() {
    this.accountService.getUser().subscribe({
      next: (user) => {
        // Als gebruiker is ingelogd
        this.navigateToCheckout(user.firstName, user.lastName, user.address, user.zipCode, user.city);
      },
      error: (err) => {
        console.warn('Kon gebruiker niet ophalen, doorgaan met gast:', err);
        // Als gebruiker niet ingelogd is, nog steeds doorgaan naar checkout
        this.navigateToCheckout('Gast', '', '', '', '');
      }
    });
  }

  private navigateToCheckout(firstName: string, lastName: string, address: string, zipCode: string, city: string) {
    const bestelData = {
      firstName,
      lastName,
      address,
      zipCode,
      city,
      items: this.cart.cart,
      totalPrice: this.cart.totalPrice
    };

    this.router.navigate(['/checkout'], {
      state: { order: bestelData }
    });

    this.cart.clearCart(); // Leeg de mand na succes
  }
}
