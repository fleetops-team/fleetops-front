import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Order, OrderRequest } from '../models/order.model';

@Injectable({
  providedIn: 'root'
})
export class OrderService {

  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/orders';

  // TODO : confirmer le chemin API avec le contrôleur Spring Boot.
  // TODO : vérifier que les DTO backend correspondent aux modèles TypeScript.
  // TODO : gérer les erreurs HTTP dans la page et afficher un message clair.
  // TODO : ajouter les opérations métier propres à ce module.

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

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
