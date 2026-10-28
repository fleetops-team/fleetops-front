import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { Orders } from './orders';
import { OrderService } from '../../core/services/order.service';
import { CustomerService } from '../../core/services/customer.service';
import { Order } from '../../core/models/order.model';

describe('Orders', () => {
  let component: Orders;
  let fixture: ComponentFixture<Orders>;

  const mockOrder: Order = {
    id: 1,
    customerId: 1,
    customerName: 'Test Customer',
    status: 'PENDING',
    orderDate: '2026-10-28',
    totalWeight: 25,
  };

  const orderServiceMock = {
    getAll: jasmine.createSpy('getAll').and.returnValue(of([mockOrder])),
    getById: jasmine.createSpy('getById').and.returnValue(of(mockOrder)),
    create: jasmine.createSpy('create').and.returnValue(of(mockOrder)),
    update: jasmine.createSpy('update').and.returnValue(of(mockOrder)),
    updateStatus: jasmine.createSpy('updateStatus').and.returnValue(of(mockOrder)),
    delete: jasmine.createSpy('delete').and.returnValue(of(undefined)),
  };

  const customerServiceMock = {
    getAll: jasmine.createSpy('getAll').and.returnValue(of([
      { id: 1, name: 'Test Customer', email: 'test@example.com', phone: '' },
    ])),
  };

  beforeEach(async () => {
    orderServiceMock.getAll.calls.reset();
    orderServiceMock.getAll.and.returnValue(of([mockOrder]));
    customerServiceMock.getAll.calls.reset();
    customerServiceMock.getAll.and.returnValue(of([
      { id: 1, name: 'Test Customer', email: 'test@example.com', phone: '' },
    ]));

    await TestBed.configureTestingModule({
      imports: [Orders],
      providers: [
        { provide: OrderService, useValue: orderServiceMock },
        { provide: CustomerService, useValue: customerServiceMock },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(Orders);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should load orders', () => {
    expect(component.orders.length).toBe(1);
    expect(component.orders[0].customerName).toBe('Test Customer');
  });

  it('should filter orders by customer name', () => {
    component.searchTerm = 'test customer';
    expect(component.filteredOrders.length).toBe(1);

    component.searchTerm = 'unknown';
    expect(component.filteredOrders.length).toBe(0);
  });

  it('should filter orders by ID', () => {
    component.searchTerm = '1';
    expect(component.filteredOrders.length).toBe(1);
  });

  it('should show an error when orders fail to load', () => {
    orderServiceMock.getAll.and.returnValue(
      throwError(() => new Error('API error')),
    );

    component.loadOrders();

    expect(component.error).toContain('Unable to load orders');
    expect(component.loading).toBeFalse();
  });
});

