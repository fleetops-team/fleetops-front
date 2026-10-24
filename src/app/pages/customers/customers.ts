import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Customer } from '../../core/models/customer.model';
import { CustomerService } from '../../core/services/customer.service';

@Component({
  selector: 'app-customers',
  imports: [CommonModule, FormsModule],
  templateUrl: './customers.html',
  styleUrl: './customers.scss'
})
export class Customers implements OnInit {

  private readonly customerService = inject(CustomerService);

  customers: Customer[] = [];
  searchTerm = '';
  showAddForm = false;
  newCustomer = {
    name: '',
    email: '',
    phone: ''
  };
  openAddForm(): void {
    this.newCustomer = {
      name: '',
      email: '',
      phone: ''
    };
    this.showAddForm = true;
  }
  closeAddForm(): void {
    this.showAddForm = false;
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
    phone: this.newCustomer.phone.trim()
  };

  if (!customer.name || !customer.email) {
    this.saveError = 'Name and email are required.';
    return;
  }

  this.saving = true;
  this.saveError = '';

  this.customerService.create(customer).subscribe({
    next: () => {
      this.saving = false;
      this.closeAddForm();
      this.searchTerm = '';
      this.loadCustomers();
    },
    error: (err) => {
      this.saving = false;
      this.saveError =
        err.status === 409
          ? 'A customer with this email already exists.'
          : 'Unable to create customer. Please try again.';
    }
  });
}

}
