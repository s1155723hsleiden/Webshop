import { Component, OnInit } from '@angular/core';
import { OrderService } from '../services/order.service';
import {OrderModel} from '../models/Order';
import {CurrencyPipe, DatePipe} from '@angular/common';


@Component({
  selector: 'app-order-list',
  templateUrl: './order-list.component.html',
  imports: [
    CurrencyPipe,
    DatePipe
  ],
  styleUrls: ['./order-list.component.scss']
})
export class OrderListComponent implements OnInit {
  orders: OrderModel[] = [];

  constructor(private orderService: OrderService) {}

  ngOnInit(): void {
    this.orderService.getOrders().subscribe({
      next: data => this.orders = data,
      error: err => console.error('Fout bij ophalen orders:', err)
    });
  }
}
