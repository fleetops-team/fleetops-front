import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import {
  Order,
  OrderRequest,
  UpdateOrderStatusRequest,
} from '../models/order.model';

@Injectable({
  providedIn: 'root',
})
export class OrderService {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/orders';

  getAll(): Observable<Order[]> {
    return this.http.get<Order[]>(this.apiUrl);
  }

  getById(id: number): Observable<Order> {
    return this.http.get<Order>(`${this.apiUrl}/${id}`);
  }

  create(data: OrderRequest): Observable<Order> {
    return this.http.post<Order>(this.apiUrl, data);
  }

  update(id: number, data: OrderRequest): Observable<Order> {
    return this.http.put<Order>(`${this.apiUrl}/${id}`, data);
  }

  updateStatus(
    id: number,
    data: UpdateOrderStatusRequest,
  ): Observable<Order> {
    return this.http.patch<Order>(`${this.apiUrl}/${id}/status`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
