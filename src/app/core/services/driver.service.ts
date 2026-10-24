import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Driver, DriverRequest } from '../models/driver.model';

@Injectable({
  providedIn: 'root'
})
export class DriverService {

  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/drivers';

  // TODO : confirmer le chemin API avec le contrôleur Spring Boot.
  // TODO : vérifier que les DTO backend correspondent aux modèles TypeScript.
  // TODO : gérer les erreurs HTTP dans la page et afficher un message clair.
  // TODO : ajouter les opérations métier propres à ce module.

  getAll(): Observable<Driver[]> {
    return this.http.get<Driver[]>(this.apiUrl);
  }

  getById(id: number): Observable<Driver> {
    return this.http.get<Driver>(`${this.apiUrl}/${id}`);
  }

  create(data: DriverRequest): Observable<Driver> {
    return this.http.post<Driver>(this.apiUrl, data);
  }

  update(id: number, data: DriverRequest): Observable<Driver> {
    return this.http.put<Driver>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
