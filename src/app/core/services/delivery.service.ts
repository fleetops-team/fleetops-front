import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  Delivery,
  DeliveryAssignmentRequest,
  DeliveryFilters,
  DeliveryRequest,
  DeliveryStatusRequest,
  DriverOption,
  OrderOption,
  VehicleOption
} from '../models/delivery.model';

@Injectable({
  providedIn: 'root'
})
export class DeliveryService {

  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/deliveries';

  getAll(filters: DeliveryFilters = {}): Observable<Delivery[]> {
    let params = new HttpParams();

    if (filters.driverId) {
      params = params.set('driverId', filters.driverId);
    }

    if (filters.status) {
      params = params.set('status', filters.status);
    }

    return this.http.get<Delivery[]>(this.apiUrl, { params });
  }

  getById(id: number): Observable<Delivery> {
    return this.http.get<Delivery>(`${this.apiUrl}/${id}`);
  }

  create(data: DeliveryRequest): Observable<Delivery> {
    return this.http.post<Delivery>(this.apiUrl, data);
  }

  updateSchedule(id: number, data: Omit<DeliveryRequest, 'orderId'>): Observable<Delivery> {
    return this.http.put<Delivery>(`${this.apiUrl}/${id}`, data);
  }

  assign(id: number, data: DeliveryAssignmentRequest): Observable<Delivery> {
    return this.http.put<Delivery>(`${this.apiUrl}/${id}/assignment`, data);
  }

  changeStatus(id: number, data: DeliveryStatusRequest): Observable<Delivery> {
    return this.http.patch<Delivery>(`${this.apiUrl}/${id}/status`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  getOrderOptions(): Observable<OrderOption[]> {
    return this.http.get<OrderOption[]>('/api/orders');
  }

  getDriverOptions(): Observable<DriverOption[]> {
    return this.http.get<DriverOption[]>('/api/drivers');
  }

  getVehicleOptions(): Observable<VehicleOption[]> {
    return this.http.get<VehicleOption[]>('/api/vehicles');
  }
}
