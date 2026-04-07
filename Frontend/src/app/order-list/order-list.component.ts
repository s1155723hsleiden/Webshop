import { Component, OnInit } from '@angular/core';
import { OrderService } from '../services/order.service';
import { OrderModel } from '../models/Order';
import { CurrencyPipe, DatePipe, CommonModule } from '@angular/common';
import { LoginService } from '../services/login.service';

@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.component.html',
  imports: [
    CurrencyPipe,
    DatePipe,
    CommonModule
  ],
  styleUrls: ['./order-list.component.scss'],
  standalone: true
})
export class OrderListComponent implements OnInit {
  orders: OrderModel[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(private orderService: OrderService, private loginService: LoginService) {}

  ngOnInit(): void {
    this.loadOrders();

    // Eventueel: subscribe op nieuwe orders van OrderService
    this.orderService.newOrder$.subscribe({
      next: (order) => {
        if (order) {
          this.orders.unshift(order); // nieuwe order bovenaan in de lijst
        }
      }
    });
  }

  private loadOrders(): void {
    if (!this.loginService.isLoggedIn) {
      this.errorMessage = 'Je moet ingelogd zijn om je bestellingen te zien.';
      this.isLoading = false;
      return;
    }

    this.orderService.getMyOrders().subscribe({
      next: (data) => {
        this.orders = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Fout bij ophalen orders:', err);
        this.errorMessage = 'Kon je bestellingen niet laden. Probeer later opnieuw.';
        this.isLoading = false;
      }
    });
  }
}
