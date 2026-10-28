import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

import { Vehicle, VehicleStatus } from '../../core/models/vehicle.model';
import { VehicleService } from '../../core/services/vehicle.service';

type StatusFilter = 'ALL' | VehicleStatus;
const REGISTRATION_PATTERN = /^[A-Z]{2}-\d{3}-[A-Z]{2}$/;

interface VehicleForm {
  registrationNumber: string;
  model: string;
  capacityKg: number | null;
  status: VehicleStatus;
}

@Component({
  selector: 'app-vehicles',
  imports: [CommonModule, FormsModule],
  templateUrl: './vehicles.html',
  styleUrl: './vehicles.scss'
})
export class Vehicles implements OnInit {

  private readonly vehicleService = inject(VehicleService);

  readonly statuses: { value: VehicleStatus; label: string }[] = [
    { value: 'AVAILABLE', label: 'Available' },
    { value: 'IN_USE', label: 'In use' },
    { value: 'MAINTENANCE', label: 'Maintenance' }
  ];

  vehicles: Vehicle[] = [];
  searchTerm = '';
  statusFilter: StatusFilter = 'ALL';

  loading = true;
  error = '';
  successMessage = '';

  showForm = false;
  editingVehicle: Vehicle | null = null;
  form: VehicleForm = this.emptyForm();
  saving = false;
  saveError = '';

  updatingId: number | null = null;

  vehicleToDelete: Vehicle | null = null;
  deleting = false;
  deleteError = '';

  private successTimer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    this.loadVehicles();
  }

  loadVehicles(): void {
    this.loading = true;
    this.error = '';

    this.vehicleService.getAll().subscribe({
      next: (data) => {
        this.vehicles = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load vehicles. Please try again.';
        this.loading = false;
      }
    });
  }

  get filteredVehicles(): Vehicle[] {
    const term = this.searchTerm.trim().toLowerCase();

    return this.vehicles.filter(vehicle => {
      const matchesStatus =
        this.statusFilter === 'ALL' || vehicle.status === this.statusFilter;

      const matchesSearch =
        !term ||
        vehicle.registrationNumber.toLowerCase().includes(term) ||
        (vehicle.model ?? '').toLowerCase().includes(term);

      return matchesStatus && matchesSearch;
    });
  }

  get availableCount(): number {
    return this.vehicles.filter(vehicle => vehicle.status === 'AVAILABLE').length;
  }

  statusLabel(status: VehicleStatus): string {
    return this.statuses.find(s => s.value === status)?.label ?? status;
  }

  // ----- Create / edit -----

  openAddForm(): void {
    this.editingVehicle = null;
    this.form = this.emptyForm();
    this.saveError = '';
    this.showForm = true;
  }

  openEditForm(vehicle: Vehicle): void {
    this.editingVehicle = vehicle;
    this.form = {
      registrationNumber: vehicle.registrationNumber,
      model: vehicle.model ?? '',
      capacityKg: vehicle.capacityKg,
      status: vehicle.status
    };
    this.saveError = '';
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.editingVehicle = null;
  }

  saveVehicle(): void {
    if (this.saving) return;

    const registrationNumber = this.form.registrationNumber.trim().toUpperCase();
    const capacityKg = this.form.capacityKg;

    if (!registrationNumber || capacityKg === null || capacityKg <= 0) {
      this.saveError = 'Registration number and a capacity greater than 0 are required.';
      return;
    }

    if (!REGISTRATION_PATTERN.test(registrationNumber)) {
      this.saveError = 'Registration number must follow the format AB-123-CD.';
      return;
    }

    if (capacityKg > 99999999.99) {
      this.saveError = 'Capacity is too large.';
      return;
    }

    const data = {
      registrationNumber,
      model: this.form.model.trim() || null,
      capacityKg
    };

    this.saving = true;
    this.saveError = '';

    const editing = this.editingVehicle;
    const request$ = editing
      ? this.vehicleService.update(editing.id, { ...data, status: this.form.status })
      : this.vehicleService.create(data);

    request$.subscribe({
      next: () => {
        this.saving = false;
        this.closeForm();
        this.showSuccess(editing ? 'Vehicle updated successfully.' : 'Vehicle created successfully.');
        this.loadVehicles();
      },
      error: (err: HttpErrorResponse) => {
        this.saving = false;
        this.saveError = this.errorMessage(err, 'Unable to save vehicle. Please try again.');
      }
    });
  }

  // ----- Status -----

  changeStatus(vehicle: Vehicle, status: VehicleStatus): void {
    if (this.updatingId !== null || status === vehicle.status) return;

    this.updatingId = vehicle.id;
    this.error = '';

    this.vehicleService.updateStatus(vehicle.id, status).subscribe({
      next: (updated) => {
        this.vehicles = this.vehicles.map(v => (v.id === updated.id ? updated : v));
        this.updatingId = null;
        this.showSuccess(`${updated.registrationNumber} is now ${this.statusLabel(updated.status).toLowerCase()}.`);
      },
      error: (err: HttpErrorResponse) => {
        this.updatingId = null;
        this.error = this.errorMessage(err, 'Unable to update status. Please try again.');
        this.loadVehicles();
      }
    });
  }

  // ----- Delete -----

  askDelete(vehicle: Vehicle): void {
    this.vehicleToDelete = vehicle;
    this.deleteError = '';
  }

  cancelDelete(): void {
    this.vehicleToDelete = null;
  }

  confirmDelete(): void {
    if (!this.vehicleToDelete || this.deleting) return;

    const vehicle = this.vehicleToDelete;
    this.deleting = true;
    this.deleteError = '';

    this.vehicleService.delete(vehicle.id).subscribe({
      next: () => {
        this.deleting = false;
        this.vehicleToDelete = null;
        this.showSuccess('Vehicle deleted successfully.');
        this.loadVehicles();
      },
      error: (err: HttpErrorResponse) => {
        this.deleting = false;
        this.deleteError = this.errorMessage(err, 'Unable to delete vehicle. Please try again.');
      }
    });
  }

  // ----- Helpers -----

  private emptyForm(): VehicleForm {
    return { registrationNumber: '', model: '', capacityKg: null, status: 'AVAILABLE' };
  }

  private showSuccess(message: string): void {
    this.successMessage = message;
    if (this.successTimer) clearTimeout(this.successTimer);
    this.successTimer = setTimeout(() => (this.successMessage = ''), 4000);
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