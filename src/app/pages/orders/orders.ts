
import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Order, OrderStatus } from '../../core/models/order.model';
import { OrderService } from '../../core/services/order.service';
import { Customer } from '../../core/models/customer.model';
import { CustomerService } from '../../core/services/customer.service';

@Component({
  selector: 'app-orders',
  imports: [CommonModule, FormsModule],
  templateUrl: './orders.html',
  styleUrl: './orders.scss',
})
export class Orders implements OnInit {
  private readonly orderService = inject(OrderService);
  private readonly customerService = inject(CustomerService);

  orders: Order[] = [];
  customers: Customer[] = [];

  searchTerm = '';
  statusFilter: OrderStatus | '' = '';

  loading = true;
  error = '';
  saving = false;
  saveError = '';

  showForm = false;
  editingOrder: Order | null = null;

  newOrder = {
    customerId: 0,
    totalWeight: 0,
  };

  readonly statuses: OrderStatus[] = [
    'PENDING',
    'CONFIRMED',
    'CANCELLED',
  ];

  ngOnInit(): void {
    this.loadCustomers();
    this.loadOrders();
  }

  loadCustomers(): void {
    this.customerService.getAll().subscribe({
      next: (data) => {
        this.customers = data;
      },
      error: () => {
        this.saveError = 'Unable to load customers.';
      },
    });
  }

  loadOrders(): void {
    this.loading = true;
    this.error = '';

    this.orderService.getAll().subscribe({
      next: (data) => {
        this.orders = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load orders. Please try again.';
        this.loading = false;
      },
    });
  }

  get filteredOrders(): Order[] {
    const term = this.searchTerm.trim().toLowerCase();

    return this.orders.filter((order) => {
      const matchesSearch =
        !term ||
        String(order.id).includes(term) ||
        order.customerName.toLowerCase().includes(term);

      const matchesStatus =
        !this.statusFilter || order.status === this.statusFilter;

      return matchesSearch && matchesStatus;
    });
  }

  openAddForm(): void {
    this.editingOrder = null;
    this.newOrder = { customerId: 0, totalWeight: 0 };
    this.saveError = '';
    this.showForm = true;
  }

  openEditForm(order: Order): void {
    this.editingOrder = order;
    this.newOrder = {
      customerId: order.customerId,
      totalWeight: order.totalWeight,
    };
    this.saveError = '';
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.editingOrder = null;
    this.saveError = '';
  }

  saveOrder(): void {
    if (
      this.saving ||
      this.newOrder.customerId <= 0 ||
      this.newOrder.totalWeight <= 0
    ) {
      this.saveError = 'Select a customer and enter a weight greater than zero.';
      return;
    }

    this.saving = true;
    this.saveError = '';

    const request = {
      customerId: Number(this.newOrder.customerId),
      totalWeight: Number(this.newOrder.totalWeight),
    };

    const operation = this.editingOrder
      ? this.orderService.update(this.editingOrder.id, request)
      : this.orderService.create(request);

    operation.subscribe({
      next: () => {
        this.saving = false;
        this.closeForm();
        this.loadOrders();
      },
      error: () => {
        this.saving = false;
        this.saveError = 'Unable to save the order. Please try again.';
      },
    });
  }

  updateStatus(order: Order, status: OrderStatus): void {
    this.orderService
      .updateStatus(order.id, { status })
      .subscribe({
        next: () => this.loadOrders(),
        error: () => {
          this.error = 'Unable to update the order status.';
        },
      });
  }

  deleteOrder(order: Order): void {
    if (!confirm(`Delete order #${order.id}?`)) {
      return;
    }

    this.orderService.delete(order.id).subscribe({
      next: () => this.loadOrders(),
      error: () => {
        this.error =
          'Unable to delete this order. It may be linked to a delivery.';
      },
    });
  }
}

