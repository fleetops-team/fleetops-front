import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { DeliveryService } from './delivery.service';

describe('DeliveryService', () => {
  let service: DeliveryService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });

    service = TestBed.inject(DeliveryService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('should get all deliveries from /api/deliveries', () => {
    service.getAll().subscribe();

    const request = httpMock.expectOne('/api/deliveries');
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('should send the driver and status filters as query parameters', () => {
    service.getAll({ driverId: 2, status: 'PLANNED' }).subscribe();

    const request = httpMock.expectOne('/api/deliveries?driverId=2&status=PLANNED');
    expect(request.request.method).toBe('GET');
    request.flush([]);
  });

  it('should create a delivery', () => {
    const body = { orderId: 1, plannedDate: '2026-12-01', timeWindowStart: '09:00', timeWindowEnd: '11:00' };

    service.create(body).subscribe();

    const request = httpMock.expectOne('/api/deliveries');
    expect(request.request.method).toBe('POST');
    expect(request.request.body).toEqual(body);
    request.flush({});
  });

  it('should assign a driver and a vehicle', () => {
    service.assign(5, { driverId: 1, vehicleId: 2 }).subscribe();

    const request = httpMock.expectOne('/api/deliveries/5/assignment');
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({ driverId: 1, vehicleId: 2 });
    request.flush({});
  });

  it('should change the status of a delivery', () => {
    service.changeStatus(5, { status: 'DELIVERED' }).subscribe();

    const request = httpMock.expectOne('/api/deliveries/5/status');
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body).toEqual({ status: 'DELIVERED' });
    request.flush({});
  });

  it('should delete a delivery', () => {
    service.delete(5).subscribe();

    const request = httpMock.expectOne('/api/deliveries/5');
    expect(request.request.method).toBe('DELETE');
    request.flush(null);
  });
});
