import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Customer } from '../../core/models/customer.model';
import { CustomerService } from '../../core/services/customer.service';
import { AuthService } from '../../core/auth/auth.service';

@Component({
  selector: 'app-customers',
  imports: [CommonModule, FormsModule],
  templateUrl: './customers.html',
  styleUrl: './customers.scss'
})
export class Customers implements OnInit {

  private readonly customerService = inject(CustomerService);
  readonly auth = inject(AuthService);

  customers: Customer[] = [];
  searchTerm = '';
  showAddForm = false;
  editingCustomerId: number | null = null;
  newCustomer = {
    name: '',
    email: '',
    phone: ''
  };
  openAddForm(): void {
    this.editingCustomerId = null;
    this.newCustomer = {
      name: '',
      email: '',
      phone: ''
    };
    this.saveError = '';
    this.showAddForm = true;
  }
  openEditForm(customer: Customer): void {
    this.editingCustomerId = customer.id;

    this.newCustomer = {
      name: customer.name,
      email: customer.email,
      phone: customer.phone ?? ''
    };

    this.saveError = '';
    this.showAddForm = true;
  }

  closeAddForm(): void {
    this.showAddForm = false;
    this.editingCustomerId = null;
    this.saveError = '';
  }
  loading = true;
  error = '';
  saving = false;
  saveError = '';
  ngOnInit(): void {
    this.loadCustomers();
  }

  loadCustomers(): void {
    this.loading = true;
    this.error = '';

    this.customerService.getAll().subscribe({
      next: (data) => {
        this.customers = data;
        this.loading = false;
      },
      error: () => {
        this.error = 'Unable to load customers. Please try again.';
        this.loading = false;
      }
    });
  }
  get filteredCustomers(): Customer[] {
  const term = this.searchTerm.trim().toLowerCase();

  if (!term) {
    return this.customers;
  }

  return this.customers.filter(customer =>
    customer.name.toLowerCase().includes(term) ||
    customer.email.toLowerCase().includes(term) ||
    (customer.phone ?? '').includes(term)
  );
}


saveCustomer(): void {
  if (this.saving) return;

  const customer = {
    name: this.newCustomer.name.trim(),
    email: this.newCustomer.email.trim(),
    phone: this.newCustomer.phone.trim() || null
  };

  if (!customer.name || !customer.email) {
    this.saveError = 'Name and email are required.';
    return;
  }

  this.saving = true;
  this.saveError = '';

  const isEditing = this.editingCustomerId !== null;

  const request = isEditing
    ? this.customerService.update(this.editingCustomerId!, customer)
    : this.customerService.create(customer);

  request.subscribe({
    next: () => {
      this.saving = false;
      this.closeAddForm();
      this.searchTerm = '';
      this.loadCustomers();
    },
    error: (err) => {
      this.saving = false;

      if (err.status === 409) {
        this.saveError = 'A customer with this email already exists.';
      } else if (err.status === 400) {
        this.saveError = 'Please check the customer information.';
      } else if (err.status === 404) {
        this.saveError = 'Customer not found.';
      } else {
        this.saveError = isEditing
          ? 'Unable to update customer. Please try again.'
          : 'Unable to create customer. Please try again.';
      }
    }
  });
}

deleteCustomer(customer: Customer): void {
  const confirmed = window.confirm(
    `Are you sure you want to delete "${customer.name}"?`
  );

  if (!confirmed) {
    return;
  }

  this.customerService.delete(customer.id).subscribe({
    next: () => {
      this.loadCustomers();
    },
    error: (err) => {
      if (err.status === 409) {
        this.error = 'This customer cannot be deleted because it has associated orders.';
      } else {
        this.error = 'Unable to delete customer. Please try again.';
      }
    }
  });
}



}
