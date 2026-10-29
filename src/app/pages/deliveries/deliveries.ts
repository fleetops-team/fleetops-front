import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {
  Delivery,
  DeliveryStatus,
  DriverOption,
  OrderOption,
  VehicleOption
} from '../../core/models/delivery.model';
import { DeliveryService } from '../../core/services/delivery.service';

export interface DeliveryAction {
  label: string;
  kind: 'assign' | 'status';
  status?: DeliveryStatus;
  tone: 'primary' | 'success' | 'danger' | 'neutral';
}

@Component({
  selector: 'app-deliveries',
  imports: [CommonModule, FormsModule],
  templateUrl: './deliveries.html',
  styleUrl: './deliveries.scss'
})
export class Deliveries implements OnInit {

  private readonly deliveryService = inject(DeliveryService);

  readonly statuses: DeliveryStatus[] = ['PENDING', 'PLANNED', 'IN_PROGRESS', 'DELIVERED', 'FAILED'];

  deliveries: Delivery[] = [];
  orders: OrderOption[] = [];
  drivers: DriverOption[] = [];
  vehicles: VehicleOption[] = [];

  searchTerm = '';
  statusFilter: DeliveryStatus | '' = '';
  driverFilter: number | null = null;

  loading = true;
  error = '';
  lookupError = '';
  actionError = '';
  actionSuccess = '';

  showCreateForm = false;
  saving = false;
  saveError = '';
  newDelivery = this.emptyDelivery();

  assigningDelivery: Delivery | null = null;
  assignment: { driverId: number | null; vehicleId: number | null } = {
    driverId: null,
    vehicleId: null
  };
  assignError = '';

  ngOnInit(): void {
    this.loadDeliveries();
    this.loadLookups();
  }

  loadDeliveries(): void {
    this.loading = true;
    this.error = '';

    this.deliveryService.getAll({
      driverId: this.driverFilter,
      status: this.statusFilter || null
    }).subscribe({
      next: (data) => {
        this.deliveries = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load deliveries. Please try again.';
        this.loading = false;
      }
    });
  }

  loadLookups(): void {
    this.lookupError = '';

    this.deliveryService.getOrderOptions().subscribe({
      next: (data) => (this.orders = data),
      error: () => (this.lookupError = 'Unable to load orders, drivers or vehicles.')
    });

    this.deliveryService.getDriverOptions().subscribe({
      next: (data) => (this.drivers = data),
      error: () => (this.lookupError = 'Unable to load orders, drivers or vehicles.')
    });

    this.deliveryService.getVehicleOptions().subscribe({
      next: (data) => (this.vehicles = data),
      error: () => (this.lookupError = 'Unable to load orders, drivers or vehicles.')
    });
  }

  applyFilters(): void {
    this.loadDeliveries();
  }

  get filteredDeliveries(): Delivery[] {
    const term = this.searchTerm.trim().toLowerCase();

    if (!term) {
      return this.deliveries;
    }

    return this.deliveries.filter(delivery =>
      String(delivery.id).includes(term) ||
      String(delivery.orderId).includes(term) ||
      (delivery.customerName ?? '').toLowerCase().includes(term) ||
      (delivery.driverName ?? '').toLowerCase().includes(term) ||
      (delivery.vehicleRegistrationNumber ?? '').toLowerCase().includes(term)
    );
  }

  get availableOrders(): OrderOption[] {
    const deliveredOrderIds = new Set(this.deliveries.map(delivery => delivery.orderId));

    return this.orders.filter(order =>
      (order.status === undefined || order.status === 'CONFIRMED') &&
      !deliveredOrderIds.has(order.id)
    );
  }

  openCreateForm(): void {
    this.newDelivery = this.emptyDelivery();
    this.saveError = '';
    this.showCreateForm = true;
  }

  closeCreateForm(): void {
    this.showCreateForm = false;
  }

  saveDelivery(): void {
    if (this.saving) return;

    const { orderId, plannedDate, timeWindowStart, timeWindowEnd } = this.newDelivery;

    if (orderId === null || !plannedDate || !timeWindowStart || !timeWindowEnd) {
      this.saveError = 'Order, date and time window are required.';
      return;
    }

    if (timeWindowEnd <= timeWindowStart) {
      this.saveError = 'The time window end must be after the start.';
      return;
    }

    this.saving = true;
    this.saveError = '';

    this.deliveryService.create({ orderId, plannedDate, timeWindowStart, timeWindowEnd }).subscribe({
      next: () => {
        this.saving = false;
        this.closeCreateForm();
        this.showSuccess('Delivery created.');
        this.loadDeliveries();
      },
      error: (err) => {
        this.saving = false;
        this.saveError = this.extractMessage(err, 'Unable to create delivery. Please try again.');
      }
    });
  }

  openAssignForm(delivery: Delivery): void {
    this.assigningDelivery = delivery;
    this.assignment = { driverId: delivery.driverId, vehicleId: delivery.vehicleId };
    this.assignError = '';
  }

  closeAssignForm(): void {
    this.assigningDelivery = null;
  }

  saveAssignment(): void {
    const delivery = this.assigningDelivery;

    if (this.saving || !delivery) return;

    const { driverId, vehicleId } = this.assignment;

    if (driverId === null || vehicleId === null) {
      this.assignError = 'Please choose a driver and a vehicle.';
      return;
    }

    this.saving = true;
    this.assignError = '';

    this.deliveryService.assign(delivery.id, { driverId, vehicleId }).subscribe({
      next: () => {
        this.saving = false;
        this.closeAssignForm();
        this.showSuccess('Driver and vehicle assigned.');
        this.loadDeliveries();
      },
      error: (err) => {
        this.saving = false;
        this.assignError = this.extractMessage(err, 'Unable to assign driver and vehicle.');
      }
    });
  }

  actionsFor(delivery: Delivery): DeliveryAction[] {
    switch (delivery.status) {
      case 'PENDING':
        return [{ label: 'Assign', kind: 'assign', tone: 'primary' }];
      case 'PLANNED':
        return [
          { label: 'Start', kind: 'status', status: 'IN_PROGRESS', tone: 'primary' },
          { label: 'Reassign', kind: 'assign', tone: 'neutral' },
          { label: 'Unassign', kind: 'status', status: 'PENDING', tone: 'neutral' }
        ];
      case 'IN_PROGRESS':
        return [
          { label: 'Delivered', kind: 'status', status: 'DELIVERED', tone: 'success' },
          { label: 'Failed', kind: 'status', status: 'FAILED', tone: 'danger' }
        ];
      case 'FAILED':
        return [{ label: 'Retry', kind: 'status', status: 'PENDING', tone: 'neutral' }];
      default:
        return [];
    }
  }

  runAction(delivery: Delivery, action: DeliveryAction): void {
    if (action.kind === 'assign') {
      this.openAssignForm(delivery);
      return;
    }

    if (!action.status) return;

    this.actionError = '';
    this.actionSuccess = '';

    this.deliveryService.changeStatus(delivery.id, { status: action.status }).subscribe({
      next: () => {
        this.showSuccess(`Delivery #${delivery.id} updated.`);
        this.loadDeliveries();
      },
      error: (err) => {
        this.actionError = this.extractMessage(err, 'Unable to update the delivery status.');
      }
    });
  }

  orderLabel(order: OrderOption): string {
    const customer = order.customerName ?? order.customer?.name;
    return customer ? `Order #${order.id} — ${customer}` : `Order #${order.id}`;
  }

  driverLabel(driver: DriverOption): string {
    const name = driver.name ?? [driver.firstName, driver.lastName].filter(Boolean).join(' ');
    return `${name || 'Driver #' + driver.id}${this.isDriverAvailable(driver) ? '' : ' (unavailable)'}`;
  }

  vehicleLabel(vehicle: VehicleOption): string {
    const label = [vehicle.registrationNumber, vehicle.model].filter(Boolean).join(' — ');
    return `${label || 'Vehicle #' + vehicle.id}${this.isVehicleAvailable(vehicle) ? '' : ' (unavailable)'}`;
  }

  isDriverAvailable(driver: DriverOption): boolean {
    return driver.available !== false;
  }

  isVehicleAvailable(vehicle: VehicleOption): boolean {
    if (vehicle.available !== undefined) {
      return vehicle.available;
    }

    return vehicle.status === undefined || vehicle.status === 'AVAILABLE';
  }

  statusLabel(status: DeliveryStatus): string {
    return status.replace('_', ' ');
  }

  private extractMessage(err: { error?: { message?: string; errors?: Record<string, string> } }, fallback: string): string {
    const validationErrors = err?.error?.errors;

    if (validationErrors) {
      return Object.values(validationErrors).join(' ');
    }

    return err?.error?.message ?? fallback;
  }

  private showSuccess(message: string): void {
    this.actionError = '';
    this.actionSuccess = message;
  }

  private emptyDelivery(): {
    orderId: number | null;
    plannedDate: string;
    timeWindowStart: string;
    timeWindowEnd: string;
  } {
    return { orderId: null, plannedDate: '', timeWindowStart: '', timeWindowEnd: '' };
  }
}
