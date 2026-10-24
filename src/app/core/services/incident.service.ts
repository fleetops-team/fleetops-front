import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import { Incident, IncidentRequest } from '../models/incident.model';

@Injectable({
  providedIn: 'root'
})
export class IncidentService {

  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/incidents';

  // TODO : confirmer le chemin API avec le contrôleur Spring Boot.
  // TODO : vérifier que les DTO backend correspondent aux modèles TypeScript.
  // TODO : gérer les erreurs HTTP dans la page et afficher un message clair.
  // TODO : ajouter les opérations métier propres à ce module.

  getAll(): Observable<Incident[]> {
    return this.http.get<Incident[]>(this.apiUrl);
  }

  getById(id: number): Observable<Incident> {
    return this.http.get<Incident>(`${this.apiUrl}/${id}`);
  }

  create(data: IncidentRequest): Observable<Incident> {
    return this.http.post<Incident>(this.apiUrl, data);
  }

  update(id: number, data: IncidentRequest): Observable<Incident> {
    return this.http.put<Incident>(`${this.apiUrl}/${id}`, data);
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
