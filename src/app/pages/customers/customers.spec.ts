import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting
} from '@angular/common/http/testing';

import { Customers } from './customers';

describe('Customers', () => {
  let component: Customers;
  let fixture: ComponentFixture<Customers>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Customers],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting()
      ]
    }).compileComponents();

    httpMock = TestBed.inject(HttpTestingController);

    fixture = TestBed.createComponent(Customers);
    component = fixture.componentInstance;
    fixture.detectChanges();

    const request = httpMock.expectOne('/api/customers');
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load customers on initialization', () => {
    expect(component.customers).toEqual([]);
    expect(component.loading).toBe(false);
  });

  it('should filter customers by name', () => {
    component.customers = [
      {
        id: 1,
        name: 'Carrefour Paris',
        email: 'contact@carrefour.fr',
        phone: '0612345678',
        createdAt: '2026-10-28T10:00:00'
      },
      {
        id: 2,
        name: 'IKEA Paris',
        email: 'contact@ikea.fr',
        phone: '0623456789',
        createdAt: '2026-10-28T11:00:00'
      }
    ];

    component.searchTerm = 'carrefour';

    expect(component.filteredCustomers.length).toBe(1);
    expect(component.filteredCustomers[0].name).toBe('Carrefour Paris');
  });
  it('should open edit form with customer data', () => {
    const customer = {
      id: 1,
      name: 'Carrefour Paris',
      email: 'contact@carrefour.fr',
      phone: '0612345678',
      createdAt: '2026-10-28T10:00:00'
    };
    component.openEditForm(customer);

    expect(component.showAddForm).toBeTrue();
    expect(component.editingCustomerId).toBe(1);
    expect(component.newCustomer.name).toBe('Carrefour Paris');
    expect(component.newCustomer.email).toBe('contact@carrefour.fr');
    expect(component.newCustomer.phone).toBe('0612345678');
  });
  it('should reset editing state when opening add form', () => {
    component.editingCustomerId = 1;
    component.openAddForm();
    expect(component.editingCustomerId).toBeNull();
    expect(component.newCustomer.name).toBe('');
    expect(component.newCustomer.email).toBe('');
    expect(component.newCustomer.phone).toBe('');
  });
  it('should update a customer through the API', () => {
    const customer = {
      id: 1,
      name: 'Carrefour Paris',
      email: 'contact@carrefour.fr',
      phone: '0612345678',
      createdAt: '2026-10-28T10:00:00'
    };
    component.openEditForm(customer);
    component.newCustomer.phone = '0622334455';
    component.saveCustomer();
    const updateRequest = httpMock.expectOne('/api/customers/1');

    expect(updateRequest.request.method).toBe('PUT');
    expect(updateRequest.request.body.phone).toBe('0622334455');
    updateRequest.flush({
      ...customer,
      phone: '0622334455'
    });
    const reloadRequest = httpMock.expectOne('/api/customers');
    expect(reloadRequest.request.method).toBe('GET');
    reloadRequest.flush([{ ...customer, phone: '0622334455' }]);

    expect(component.editingCustomerId).toBeNull();
    expect(component.showAddForm).toBeFalse();
  });
  it('should delete a customer after confirmation', () => {
    const customer = {
      id: 1,
      name: 'Test FleetOps',
      email: 'test.customer@fleetops.com',
      phone: '0612345678',
      createdAt: '2026-10-28T10:00:00'
    };
    spyOn(window, 'confirm').and.returnValue(true);
    component.deleteCustomer(customer);
    const deleteRequest = httpMock.expectOne('/api/customers/1');
    expect(deleteRequest.request.method).toBe('DELETE');
    deleteRequest.flush(null);

    const reloadRequest = httpMock.expectOne('/api/customers');
    expect(reloadRequest.request.method).toBe('GET');
    reloadRequest.flush([]);
    
    expect(component.customers).toEqual([]);
  });


});
