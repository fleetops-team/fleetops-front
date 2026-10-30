
import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

import {
  Incident,
  IncidentStatus,
  CreateIncidentRequest,
  UpdateIncidentRequest
} from '../models/incident.model';

@Injectable({
  providedIn: 'root'
})
export class IncidentService {

  private readonly http = inject(HttpClient);
  private readonly apiUrl = '/api/incidents';

  getAll(): Observable<Incident[]> {
    return this.http.get<Incident[]>(this.apiUrl);
  }

  getById(id: number): Observable<Incident> {
    return this.http.get<Incident>(`${this.apiUrl}/${id}`);
  }

  getByRoute(routeId: number): Observable<Incident[]> {
    return this.http.get<Incident[]>(
      `${this.apiUrl}/route/${routeId}`
    );
  }

  getByStatus(status: IncidentStatus): Observable<Incident[]> {
    return this.http.get<Incident[]>(
      `${this.apiUrl}/status/${status}`
    );
  }

  create(data: CreateIncidentRequest): Observable<Incident> {
    return this.http.post<Incident>(this.apiUrl, data);
  }

  update(id: number, data: UpdateIncidentRequest): Observable<Incident> {
    return this.http.put<Incident>(
      `${this.apiUrl}/${id}`,
      data
    );
  }

  delete(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }
}
