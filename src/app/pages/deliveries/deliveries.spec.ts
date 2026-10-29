import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { Deliveries } from './deliveries';
import { Delivery } from '../../core/models/delivery.model';

describe('Deliveries', () => {
  let component: Deliveries;
  let fixture: ComponentFixture<Deliveries>;
  let httpMock: HttpTestingController;

  const pendingDelivery: Delivery = {
    id: 3,
    orderId: 3,
    customerName: 'Carrefour Paris',
    deliveryAddressId: 3,
    driverId: null,
    driverName: null,
    vehicleId: null,
    vehicleRegistrationNumber: null,
    status: 'PENDING',
    plannedDate: '2026-10-07',
    timeWindowStart: '14:00:00',
    timeWindowEnd: '16:00:00',
    deliveredAt: null
  };

  const plannedDelivery: Delivery = {
    ...pendingDelivery,
    id: 1,
    orderId: 1,
    customerName: 'Leclerc Lyon',
    driverId: 1,
    driverName: 'Lucas Bernard',
    vehicleId: 1,
    vehicleRegistrationNumber: 'AB-123-CD',
    status: 'PLANNED'
  };

  function flushInitialRequests(deliveries: Delivery[] = [pendingDelivery, plannedDelivery]): void {
    httpMock.expectOne('/api/deliveries').flush(deliveries);
    httpMock.expectOne('/api/orders').flush([
      { id: 1, status: 'CONFIRMED' },
      { id: 3, status: 'PENDING' },
      { id: 4, status: 'CONFIRMED' },
      { id: 5, status: 'CANCELLED' }
    ]);
    httpMock.expectOne('/api/drivers').flush([
      { id: 1, firstName: 'Lucas', lastName: 'Bernard', available: true },
      { id: 3, firstName: 'Hugo', lastName: 'Martin', available: false }
    ]);
    httpMock.expectOne('/api/vehicles').flush([
      { id: 1, registrationNumber: 'AB-123-CD', model: 'Renault Master', status: 'AVAILABLE' },
      { id: 3, registrationNumber: 'ZZ-999-ZZ', model: 'Ford Transit', status: 'MAINTENANCE' }
    ]);
    fixture.detectChanges();
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Deliveries],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(Deliveries);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should create and display the loaded deliveries', () => {
    flushInitialRequests();

    const rows = fixture.nativeElement.querySelectorAll('tbody tr');

    expect(component).toBeTruthy();
    expect(component.deliveries.length).toBe(2);
    expect(rows.length).toBe(2);
  });

  it('should display an error message when deliveries cannot be loaded', () => {
    httpMock.expectOne('/api/deliveries').flush('error', { status: 500, statusText: 'Server Error' });
    httpMock.expectOne('/api/orders').flush([]);
    httpMock.expectOne('/api/drivers').flush([]);
    httpMock.expectOne('/api/vehicles').flush([]);
    fixture.detectChanges();

    expect(component.error).toBe('Unable to load deliveries. Please try again.');
    expect(fixture.nativeElement.textContent).toContain('Unable to load deliveries');
  });

  it('should filter deliveries by customer, driver or vehicle', () => {
    flushInitialRequests();

    component.searchTerm = 'leclerc';
    expect(component.filteredDeliveries.map(delivery => delivery.id)).toEqual([1]);

    component.searchTerm = 'ab-123';
    expect(component.filteredDeliveries.map(delivery => delivery.id)).toEqual([1]);

    component.searchTerm = 'unknown';
    expect(component.filteredDeliveries.length).toBe(0);
  });

  it('should only propose confirmed orders that have no delivery yet', () => {
    flushInitialRequests();

    expect(component.availableOrders.map(order => order.id)).toEqual([4]);
  });

  it('should reload deliveries with the selected status filter', () => {
    flushInitialRequests();

    component.statusFilter = 'PLANNED';
    component.applyFilters();

    const request = httpMock.expectOne('/api/deliveries?status=PLANNED');
    expect(request.request.method).toBe('GET');
    request.flush([plannedDelivery]);

    expect(component.deliveries.length).toBe(1);
  });

  it('should propose the right actions for each status', () => {
    flushInitialRequests();

    expect(component.actionsFor(pendingDelivery).map(action => action.label)).toEqual(['Assign']);
    expect(component.actionsFor(plannedDelivery).map(action => action.label))
      .toEqual(['Start', 'Reassign', 'Unassign']);
    expect(component.actionsFor({ ...plannedDelivery, status: 'IN_PROGRESS' }).map(action => action.label))
      .toEqual(['Delivered', 'Failed']);
    expect(component.actionsFor({ ...plannedDelivery, status: 'DELIVERED' })).toEqual([]);
  });

  it('should refuse a time window whose end is before its start', () => {
    flushInitialRequests();

    component.newDelivery = {
      orderId: 4,
      plannedDate: '2026-12-01',
      timeWindowStart: '11:00',
      timeWindowEnd: '09:00'
    };
    component.saveDelivery();

    httpMock.expectNone('/api/deliveries');
    expect(component.saveError).toBe('The time window end must be after the start.');
  });

  it('should create a delivery and reload the list', () => {
    flushInitialRequests();

    component.openCreateForm();
    component.newDelivery = {
      orderId: 4,
      plannedDate: '2026-12-01',
      timeWindowStart: '09:00',
      timeWindowEnd: '11:00'
    };
    component.saveDelivery();

    const request = httpMock.expectOne('/api/deliveries');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual({
      orderId: 4,
      plannedDate: '2026-12-01',
      timeWindowStart: '09:00',
      timeWindowEnd: '11:00'
    });
    request.flush({ ...pendingDelivery, id: 10, orderId: 4 });

    httpMock.expectOne('/api/deliveries').flush([pendingDelivery]);

    expect(component.showCreateForm).toBeFalse();
    expect(component.actionSuccess).toBe('Delivery created.');
  });

  it('should display the backend message when the assignment is refused', () => {
    flushInitialRequests();

    component.openAssignForm(pendingDelivery);
    component.assignment = { driverId: 3, vehicleId: 1 };
    component.saveAssignment();

    const request = httpMock.expectOne('/api/deliveries/3/assignment');
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({ driverId: 3, vehicleId: 1 });
    request.flush(
      { status: 409, message: 'Driver with id 3 is not available' },
      { status: 409, statusText: 'Conflict' }
    );

    expect(component.assignError).toBe('Driver with id 3 is not available');
    expect(component.assigningDelivery).not.toBeNull();
  });

  it('should send the new status when an action is run', () => {
    flushInitialRequests();

    component.runAction(plannedDelivery, { label: 'Start', kind: 'status', status: 'IN_PROGRESS', tone: 'primary' });

    const request = httpMock.expectOne('/api/deliveries/1/status');
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual({ status: 'IN_PROGRESS' });
    request.flush({ ...plannedDelivery, status: 'IN_PROGRESS' });

    httpMock.expectOne('/api/deliveries').flush([]);
  });

  it('should display the backend message when a status change is refused', () => {
    flushInitialRequests();

    component.runAction(pendingDelivery, { label: 'Delivered', kind: 'status', status: 'DELIVERED', tone: 'success' });

    httpMock.expectOne('/api/deliveries/3/status').flush(
      { status: 409, message: 'Cannot change delivery status from PENDING to DELIVERED' },
      { status: 409, statusText: 'Conflict' }
    );

    expect(component.actionError).toBe('Cannot change delivery status from PENDING to DELIVERED');
  });
});
