import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterLink } from '@angular/router';
import { OrderService } from '../services/order.service';
import { LoginService, User } from '../services/login.service';
import { OrderModel } from '../models/Order';

@Component({
  selector: 'app-pay-checkout',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './pay-checkout.component.html',
  styleUrls: ['./pay-checkout.component.scss']
})
export class PayCheckoutComponent implements OnInit {
  private router = inject(Router);
  private orderService = inject(OrderService);
  private loginService = inject(LoginService);

  order: any = null;
  user: User | null = null;
  isLoading = true;

  ngOnInit() {
    console.log('CheckoutComponent: ngOnInit called');
    console.log('Is logged in:', this.loginService.isLoggedIn);
    console.log('Token:', this.loginService.getToken() ? 'exists' : 'missing');

    // Pak de data uit de 'history state'
    const state = history.state;
    console.log('History state:', state);

    if (state && state.order) {
      this.order = state.order;
      console.log('Order received:', this.order);

      // Load user details first, then save order
      this.loadUserDetailsAndSaveOrder();
    } else {
      console.warn('No order data in history state');
      this.isLoading = false;
    }
  }

  private loadUserDetailsAndSaveOrder() {
    console.log('Loading user details...');

    if (!this.loginService.isLoggedIn) {
      console.warn('User not logged in, skipping user details fetch');
      this.isLoading = false;
      this.saveOrderToBackendAsGuest();
      return;
    }

    this.loginService.getUser().subscribe({
      next: (user: User) => {
        console.log('✅ User details loaded successfully:', user);
        this.user = user;
        this.saveOrderToBackend(user);
      },
      error: (error) => {
        console.error('❌ Error getting user:', error);
        this.isLoading = false;
        this.saveOrderToBackendAsGuest();
      }
    });
  }

  private saveOrderToBackend(user: User) {
    console.log('Saving order with user ID:', user.id);

    if (!this.order || !user.id) {
      console.error('Cannot save order: missing data');
      this.isLoading = false;
      return;
    }

    const armbandIds = this.order.items.map((item: any) => item.product.id);
    console.log('Armband IDs:', armbandIds);

    this.orderService.createOrder(user.id, armbandIds, this.order.totalPrice)
      .subscribe({
        next: (order: OrderModel) => {
          console.log('✅ Order saved successfully with user:', order);
          this.orderService.newOrder$.next(order); // Update OrderListComponent automatisch
          this.isLoading = false;
        },
        error: (error) => {
          console.error('❌ Error saving order:', error);
          this.isLoading = false;
        }
      });
  }

  private saveOrderToBackendAsGuest() {
    console.log('Saving order as guest/fallback...');

    if (!this.order) {
      console.warn('Cannot save order: missing order data');
      return;
    }

    const armbandIds = this.order.items.map((item: any) => item.product.id);
    const userId = this.extractUserIdFromToken();

    if (userId) {
      console.log('✅ Successfully extracted user ID from token:', userId);
      this.orderService.createOrder(userId, armbandIds, this.order.totalPrice).subscribe({
        next: (order: OrderModel) => {
          console.log('✅ Order saved successfully (guest mode):', order);
          this.orderService.newOrder$.next(order);
        },
        error: (error) => {
          console.error('❌ Error saving order (guest mode):', error);
        }
      });
    } else {
      console.warn('❌ Cannot determine user ID from token. Order might not be saved.');
    }

    this.isLoading = false;
  }

  private extractUserIdFromToken(): number | null {
    const token = this.loginService.getToken();
    if (!token) return null;

    try {
      const parts = token.split('.');
      if (parts.length !== 3) return null;

      const payloadStr = parts[1];
      const padded = payloadStr + '==='.slice((payloadStr.length + 3) % 4);
      const payload = JSON.parse(atob(padded));

      const userId = payload.id || payload.userId || payload.user_id || payload.sub || (payload.user && payload.user.id);
      return userId ? parseInt(userId, 10) : null;
    } catch {
      return null;
    }
  }
}
