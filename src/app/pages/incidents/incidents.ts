
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

import {
  Incident,
  IncidentStatus,
  CreateIncidentRequest,
  UpdateIncidentRequest
} from '../../core/models/incident.model';
import { IncidentService } from '../../core/services/incident.service';

type StatusFilter = 'ALL' | IncidentStatus;

interface IncidentForm {
  routeId: number | null;
  type: string;
  description: string;
  status: IncidentStatus;
}

@Component({
  selector: 'app-incidents',
  imports: [CommonModule, FormsModule],
  templateUrl: './incidents.html',
  styleUrl: './incidents.scss'
})
export class Incidents implements OnInit {

  private readonly incidentService = inject(IncidentService);

  incidents: Incident[] = [];
  searchTerm = '';
  statusFilter: StatusFilter = 'ALL';

  loading = true;
  error = '';
  successMessage = '';

  showForm = false;
  editingIncident: Incident | null = null;
  form: IncidentForm = this.emptyForm();
  saving = false;
  saveError = '';

  incidentToDelete: Incident | null = null;
  deleting = false;
  deleteError = '';

  ngOnInit(): void {
    this.loadIncidents();
  }

  loadIncidents(): void {
    this.loading = true;
    this.error = '';

    this.incidentService.getAll().subscribe({
      next: (data) => {
        this.incidents = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load incidents. Please try again.';
        this.loading = false;
      }
    });
  }

  get filteredIncidents(): Incident[] {
    const term = this.searchTerm.trim().toLowerCase();

    return this.incidents.filter(incident => {
      const matchesStatus =
        this.statusFilter === 'ALL' ||
        incident.status === this.statusFilter;

      const matchesSearch =
        !term ||
        incident.type.toLowerCase().includes(term) ||
        incident.description.toLowerCase().includes(term) ||
        String(incident.id).includes(term) ||
        String(incident.routeId).includes(term);

      return matchesStatus && matchesSearch;
    });
  }

  get openCount(): number {
    return this.incidents.filter(i => i.status === 'OPEN').length;
  }

  get inProgressCount(): number {
    return this.incidents.filter(i => i.status === 'IN_PROGRESS').length;
  }

  get resolvedCount(): number {
    return this.incidents.filter(i => i.status === 'RESOLVED').length;
  }

  openAddForm(): void {
    this.editingIncident = null;
    this.form = this.emptyForm();
    this.saveError = '';
    this.showForm = true;
  }

  openEditForm(incident: Incident): void {
    this.editingIncident = incident;
    this.form = {
      routeId: incident.routeId,
      type: incident.type,
      description: incident.description,
      status: incident.status
    };
    this.saveError = '';
    this.showForm = true;
  }

  closeForm(): void {
    if (this.saving) return;
    this.showForm = false;
    this.editingIncident = null;
  }

  saveIncident(): void {
    if (this.saving) return;

    const type = this.form.type.trim();
    const description = this.form.description.trim();

    if (!type || !description) {
      this.saveError = 'Type and description are required.';
      return;
    }

    if (type.length > 50) {
      this.saveError = 'Type must not exceed 50 characters.';
      return;
    }

    const editing = this.editingIncident;

    if (!editing && (
      this.form.routeId === null ||
      !Number.isSafeInteger(this.form.routeId) ||
      this.form.routeId <= 0
    )) {
      this.saveError = 'A valid route ID is required.';
      return;
    }

    const request$ = editing
      ? this.incidentService.update(editing.id, {
          type,
          description,
          status: this.form.status
        } satisfies UpdateIncidentRequest)
      : this.incidentService.create({
          routeId: this.form.routeId!,
          type,
          description
        } satisfies CreateIncidentRequest);

    this.saving = true;
    this.saveError = '';

    request$.subscribe({
      next: () => {
        this.saving = false;
        this.closeForm();
        this.successMessage = editing
          ? 'Incident updated successfully.'
          : 'Incident created successfully.';
        this.loadIncidents();
      },
      error: (err: HttpErrorResponse) => {
        this.saving = false;
        this.saveError = this.errorMessage(
          err,
          'Unable to save incident. Please try again.'
        );
      }
    });
  }

  askDelete(incident: Incident): void {
    this.incidentToDelete = incident;
    this.deleteError = '';
  }

  cancelDelete(): void {
    if (this.deleting) return;
    this.incidentToDelete = null;
  }

  confirmDelete(): void {
    if (!this.incidentToDelete || this.deleting) return;

    const incident = this.incidentToDelete;
    this.deleting = true;
    this.deleteError = '';

    this.incidentService.delete(incident.id).subscribe({
      next: () => {
        this.deleting = false;
        this.incidentToDelete = null;
        this.successMessage = 'Incident deleted successfully.';
        this.loadIncidents();
      },
      error: (err: HttpErrorResponse) => {
        this.deleting = false;
        this.deleteError = this.errorMessage(
          err,
          'Unable to delete incident. Please try again.'
        );
      }
    });
  }

  statusLabel(status: IncidentStatus): string {
    switch (status) {
      case 'OPEN': return 'Open';
      case 'IN_PROGRESS': return 'In Progress';
      case 'RESOLVED': return 'Resolved';
    }
  }

  private emptyForm(): IncidentForm {
    return {
      routeId: null,
      type: '',
      description: '',
      status: 'OPEN'
    };
  }

  private errorMessage(err: HttpErrorResponse, fallback: string): string {
    const body = err.error;

    if (err.status === 400 && body?.errors) {
      return Object.values(body.errors).join(' ');
    }

    if ((err.status === 404 || err.status === 409) && body?.message) {
      return body.message;
    }

    return fallback;
  }
}
