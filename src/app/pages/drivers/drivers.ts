import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpErrorResponse } from '@angular/common/http';

import { Driver } from '../../core/models/driver.model';
import { DriverService } from '../../core/services/driver.service';

type AvailabilityFilter = 'ALL' | 'AVAILABLE' | 'UNAVAILABLE';
const LICENSE_PATTERN = /^DRV-\d{3,6}$/;
const PHONE_PATTERN = /^0[1-9]\d{8}$/;

interface DriverForm {
  firstName: string;
  lastName: string;
  phone: string;
  licenseNumber: string;
  available: boolean;
}

@Component({
  selector: 'app-drivers',
  imports: [CommonModule, FormsModule],
  templateUrl: './drivers.html',
  styleUrl: './drivers.scss'
})
export class Drivers implements OnInit {

  private readonly driverService = inject(DriverService);

  drivers: Driver[] = [];
  searchTerm = '';
  availabilityFilter: AvailabilityFilter = 'ALL';

  loading = true;
  error = '';
  successMessage = '';

  showForm = false;
  editingDriver: Driver | null = null;
  form: DriverForm = this.emptyForm();
  saving = false;
  saveError = '';

  togglingId: number | null = null;

  driverToDelete: Driver | null = null;
  deleting = false;
  deleteError = '';

  private successTimer: ReturnType<typeof setTimeout> | null = null;

  ngOnInit(): void {
    this.loadDrivers();
  }

  loadDrivers(): void {
    this.loading = true;
    this.error = '';

    this.driverService.getAll().subscribe({
      next: (data) => {
        this.drivers = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load drivers. Please try again.';
        this.loading = false;
      }
    });
  }

  get filteredDrivers(): Driver[] {
    const term = this.searchTerm.trim().toLowerCase();

    return this.drivers.filter(driver => {
      const matchesAvailability =
        this.availabilityFilter === 'ALL' ||
        (this.availabilityFilter === 'AVAILABLE' && driver.available) ||
        (this.availabilityFilter === 'UNAVAILABLE' && !driver.available);

      const matchesSearch =
        !term ||
        driver.firstName.toLowerCase().includes(term) ||
        driver.lastName.toLowerCase().includes(term) ||
        driver.licenseNumber.toLowerCase().includes(term) ||
        (driver.phone ?? '').includes(term);

      return matchesAvailability && matchesSearch;
    });
  }

  get availableCount(): number {
    return this.drivers.filter(driver => driver.available).length;
  }

  initials(driver: Driver): string {
    return (driver.firstName.charAt(0) + driver.lastName.charAt(0)).toUpperCase();
  }

  // ----- Create / edit -----

  openAddForm(): void {
    this.editingDriver = null;
    this.form = this.emptyForm();
    this.saveError = '';
    this.showForm = true;
  }

  openEditForm(driver: Driver): void {
    this.editingDriver = driver;
    this.form = {
      firstName: driver.firstName,
      lastName: driver.lastName,
      phone: driver.phone ?? '',
      licenseNumber: driver.licenseNumber,
      available: driver.available
    };
    this.saveError = '';
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.editingDriver = null;
  }

  saveDriver(): void {
    if (this.saving) return;

    const data = {
      firstName: this.form.firstName.trim(),
      lastName: this.form.lastName.trim(),
      phone: this.form.phone.replace(/[\s.]/g, '') || null,
      licenseNumber: this.form.licenseNumber.trim().toUpperCase()
    };

    if (!data.firstName || !data.lastName || !data.licenseNumber) {
      this.saveError = 'First name, last name and license number are required.';
      return;
    }

    if (!LICENSE_PATTERN.test(data.licenseNumber)) {
      this.saveError = 'License number must follow the format DRV-123.';
      return;
    }

    if (data.phone !== null && !PHONE_PATTERN.test(data.phone)) {
      this.saveError = 'Phone must be a valid French number, e.g. 0612345678.';
      return;
    }
    this.saving = true;
    this.saveError = '';

    const editing = this.editingDriver;
    const request$ = editing
      ? this.driverService.update(editing.id, { ...data, available: this.form.available })
      : this.driverService.create(data);

    request$.subscribe({
      next: () => {
        this.saving = false;
        this.closeForm();
        this.showSuccess(editing ? 'Driver updated successfully.' : 'Driver created successfully.');
        this.loadDrivers();
      },
      error: (err: HttpErrorResponse) => {
        this.saving = false;
        this.saveError = this.errorMessage(err, 'Unable to save driver. Please try again.');
      }
    });
  }

  // ----- Availability -----

  toggleAvailability(driver: Driver): void {
    if (this.togglingId !== null) return;

    this.togglingId = driver.id;
    this.error = '';

    this.driverService.updateAvailability(driver.id, !driver.available).subscribe({
      next: (updated) => {
        this.drivers = this.drivers.map(d => (d.id === updated.id ? updated : d));
        this.togglingId = null;
        this.showSuccess(
          `${updated.firstName} ${updated.lastName} is now ${updated.available ? 'available' : 'unavailable'}.`
        );
      },
      error: (err: HttpErrorResponse) => {
        this.togglingId = null;
        this.error = this.errorMessage(err, 'Unable to update availability. Please try again.');
      }
    });
  }

  // ----- Delete -----

  askDelete(driver: Driver): void {
    this.driverToDelete = driver;
    this.deleteError = '';
  }

  cancelDelete(): void {
    this.driverToDelete = null;
  }

  confirmDelete(): void {
    if (!this.driverToDelete || this.deleting) return;

    const driver = this.driverToDelete;
    this.deleting = true;
    this.deleteError = '';

    this.driverService.delete(driver.id).subscribe({
      next: () => {
        this.deleting = false;
        this.driverToDelete = null;
        this.showSuccess('Driver deleted successfully.');
        this.loadDrivers();
      },
      error: (err: HttpErrorResponse) => {
        this.deleting = false;
        this.deleteError = this.errorMessage(err, 'Unable to delete driver. Please try again.');
      }
    });
  }

  // ----- Helpers -----

  private emptyForm(): DriverForm {
    return { firstName: '', lastName: '', phone: '', licenseNumber: '', available: true };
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