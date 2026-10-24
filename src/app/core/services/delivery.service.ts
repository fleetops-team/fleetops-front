import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Delivery, DeliveryRequest } from '../models/delivery.model';

@Injectable({
  providedIn: 'root'
})
export class DeliveryService {

  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/deliverys';

  // TODO : confirmer le chemin API avec le contrôleur Spring Boot.
  // TODO : vérifier que les DTO backend correspondent aux modèles TypeScript.
  // TODO : gérer les erreurs HTTP dans la page et afficher un message clair.
  // TODO : ajouter les opérations métier propres à ce module.

  getAll(): Observable<Delivery[]> {
    return this.http.get<Delivery[]>(this.apiUrl);
  }

  getById(id: number): Observable<Delivery> {
    return this.http.get<Delivery>(`${this.apiUrl}/${id}`);
  }

  create(data: DeliveryRequest): Observable<Delivery> {
    return this.http.post<Delivery>(this.apiUrl, data);
  }

  update(id: number, data: DeliveryRequest): Observable<Delivery> {
    return this.http.put<Delivery>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
