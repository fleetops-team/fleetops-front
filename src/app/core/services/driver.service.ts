import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  CreateDriverRequest,
  Driver,
  UpdateDriverRequest
} from '../models/driver.model';

@Injectable({
  providedIn: 'root'
})
export class DriverService {

  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/drivers';

  getAll(): Observable<Driver[]> {
    return this.http.get<Driver[]>(this.apiUrl);
  }

  getAvailable(): Observable<Driver[]> {
    return this.http.get<Driver[]>(`${this.apiUrl}/available`);
  }

  getById(id: number): Observable<Driver> {
    return this.http.get<Driver>(`${this.apiUrl}/${id}`);
  }

  create(data: CreateDriverRequest): Observable<Driver> {
    return this.http.post<Driver>(this.apiUrl, data);
  }

  update(id: number, data: UpdateDriverRequest): Observable<Driver> {
    return this.http.put<Driver>(`${this.apiUrl}/${id}`, data);
  }

  updateAvailability(id: number, available: boolean): Observable<Driver> {
    return this.http.patch<Driver>(`${this.apiUrl}/${id}/availability`, { available });
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}