import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import {Observable, Subject, tap} from 'rxjs';
import { OrderModel } from '../models/Order';
import { LoginService } from './login.service';

@Injectable({
  providedIn: 'root'
})
export class OrderService {
  private apiUrl = 'http://localhost:8080/api/order';

  // Subject voor nieuwe orders
  public newOrder$ = new Subject<OrderModel>();

  constructor(private http: HttpClient, private loginService: LoginService) {}

  private getHeaders(): HttpHeaders {
    const token = this.loginService.getToken();
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    });
  }

  // 1. Create a new order
  createOrder(userId: number, armbandIds: number[], totalPrice: number): Observable<any> {
    const headers = this.getHeaders();
    const body = { userId, armbandIds, totalPrice };

    return this.http.post<any>(this.apiUrl, body, { headers }).pipe(
      tap((response) => {
        // Als je backend nu een object stuurt, komt het hier binnen
        this.newOrder$.next(response);
      })
    );
  }

  // 2. Get user's orders
  getMyOrders(): Observable<OrderModel[]> {
    const headers = this.getHeaders();
    return this.http.get<OrderModel[]>(`${this.apiUrl}/my-orders`, { headers });
  }

  // 3. Get all orders (Admin)
  getAllOrders(): Observable<OrderModel[]> {
    const headers = this.getHeaders();
    return this.http.get<OrderModel[]>(`${this.apiUrl}/all`, { headers });
  }

  // 4. Get single order by ID
  getOrderById(orderId: number): Observable<OrderModel> {
    const headers = this.getHeaders();
    return this.http.get<OrderModel>(`${this.apiUrl}/${orderId}`, { headers });
  }

  // 5. Get orders by user ID
  getOrdersByUserId(userId: number): Observable<OrderModel[]> {
    const headers = this.getHeaders();
    return this.http.get<OrderModel[]>(`${this.apiUrl}/user/${userId}`, { headers });
  }

  // 6. Update order status
  updateOrderStatus(orderId: number, status: string): Observable<any> {
    const headers = this.getHeaders();
    return this.http.put(`${this.apiUrl}/${orderId}/status?status=${status}`, {}, { headers });
  }

  // 7. Delete order
  deleteOrder(orderId: number): Observable<any> {
    const headers = this.getHeaders();
    return this.http.delete(`${this.apiUrl}/${orderId}`, { headers });
  }
}
