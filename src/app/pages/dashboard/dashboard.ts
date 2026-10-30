
import { Component, computed, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
import { forkJoin } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import {
  LucideAngularModule,
  Package,
  Truck,
  UserRound,
  CarFront,
  ChartNoAxesColumn,
  ClipboardList
} from 'lucide-angular';

import { OrderService } from '../../core/services/order.service';
import { DeliveryService } from '../../core/services/delivery.service';
import { DriverService } from '../../core/services/driver.service';
import { VehicleService } from '../../core/services/vehicle.service';

import { Order } from '../../core/models/order.model';
import { Delivery } from '../../core/models/delivery.model';
import { Driver } from '../../core/models/driver.model';
import { Vehicle } from '../../core/models/vehicle.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [LucideAngularModule, RouterLink, DatePipe],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard {
  private readonly orderService = inject(OrderService);
  private readonly deliveryService = inject(DeliveryService);
  private readonly driverService = inject(DriverService);
  private readonly vehicleService = inject(VehicleService);

  readonly Package = Package;
  readonly Truck = Truck;
  readonly UserRound = UserRound;
  readonly CarFront = CarFront;
  readonly ChartNoAxesColumn = ChartNoAxesColumn;
  readonly ClipboardList = ClipboardList;

  readonly orders = signal<Order[]>([]);
  readonly deliveries = signal<Delivery[]>([]);
  readonly drivers = signal<Driver[]>([]);
  readonly vehicles = signal<Vehicle[]>([]);

  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  readonly totalOrders = computed(() => this.orders().length);

  readonly activeDeliveries = computed(() =>
    this.deliveries().filter(
      delivery =>
        delivery.status === 'PLANNED' ||
        delivery.status === 'IN_PROGRESS'
    ).length
  );

  readonly availableDrivers = computed(() =>
    this.drivers().filter(driver => driver.available).length
  );

  readonly totalVehicles = computed(() => this.vehicles().length);

  readonly availableVehicles = computed(() =>
    this.vehicles().filter(vehicle => vehicle.status === 'AVAILABLE').length
  );

  readonly inUseVehicles = computed(() =>
    this.vehicles().filter(vehicle => vehicle.status === 'IN_USE').length
  );

  readonly maintenanceVehicles = computed(() =>
    this.vehicles().filter(vehicle => vehicle.status === 'MAINTENANCE').length
  );

  readonly recentOrders = computed(() =>
    [...this.orders()]
      .sort(
        (a, b) =>
          new Date(b.orderDate).getTime() -
          new Date(a.orderDate).getTime()
      )
      .slice(0, 5)
  );

  readonly deliveryStatusCounts = computed(() => {
    const deliveries = this.deliveries();

    return {
      pending: deliveries.filter(d => d.status === 'PENDING').length,
      planned: deliveries.filter(d => d.status === 'PLANNED').length,
      inProgress: deliveries.filter(d => d.status === 'IN_PROGRESS').length,
      delivered: deliveries.filter(d => d.status === 'DELIVERED').length,
      failed: deliveries.filter(d => d.status === 'FAILED').length
    };
  });

  constructor() {
    forkJoin({
      orders: this.orderService.getAll(),
      deliveries: this.deliveryService.getAll(),
      drivers: this.driverService.getAll(),
      vehicles: this.vehicleService.getAll()
    })
      .pipe(takeUntilDestroyed())
      .subscribe({
        next: ({ orders, deliveries, drivers, vehicles }) => {
          this.orders.set(orders);
          this.deliveries.set(deliveries);
          this.drivers.set(drivers);
          this.vehicles.set(vehicles);
          this.loading.set(false);
        },
        error: () => {
          this.error.set('Unable to load dashboard data.');
          this.loading.set(false);
        }
      });
  }
}
