import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { Drivers } from './drivers';
import { Driver } from '../../core/models/driver.model';

describe('Drivers', () => {
  let component: Drivers;
  let fixture: ComponentFixture<Drivers>;
  let http: HttpTestingController;

  const mockDrivers: Driver[] = [
    { id: 1, firstName: 'Lucas', lastName: 'Bernard', phone: '0611111111', licenseNumber: 'DRV-001', available: true },
    { id: 2, firstName: 'Emma', lastName: 'Robert', phone: '0622222222', licenseNumber: 'DRV-002', available: false }
  ];

  function loadWith(drivers: Driver[]): void {
    http.expectOne('/api/drivers').flush(drivers);
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Drivers],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(Drivers);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('should create and load drivers', () => {
    loadWith(mockDrivers);

    expect(component).toBeTruthy();
    expect(component.drivers.length).toBe(2);
    expect(component.loading).toBeFalse();
  });

  it('should display an error when loading fails', () => {
    http.expectOne('/api/drivers').flush('error', { status: 500, statusText: 'Server Error' });

    expect(component.error).toContain('Unable to load drivers');
    expect(component.loading).toBeFalse();
  });

  it('should filter drivers by search term', () => {
    loadWith(mockDrivers);

    component.searchTerm = 'emma';

    expect(component.filteredDrivers.length).toBe(1);
    expect(component.filteredDrivers[0].lastName).toBe('Robert');
  });

  it('should filter drivers by availability', () => {
    loadWith(mockDrivers);

    component.availabilityFilter = 'AVAILABLE';
    expect(component.filteredDrivers.map(d => d.id)).toEqual([1]);

    component.availabilityFilter = 'UNAVAILABLE';
    expect(component.filteredDrivers.map(d => d.id)).toEqual([2]);
  });

  it('should create a driver and reload the list', () => {
    loadWith([]);

    component.openAddForm();
    component.form = {
      firstName: ' Hugo ',
      lastName: 'Petit',
      phone: '',
      licenseNumber: 'DRV-003',
      available: true
    };
    component.saveDriver();

    const post = http.expectOne(r => r.method === 'POST' && r.url === '/api/drivers');
    expect(post.request.body).toEqual({
      firstName: 'Hugo',
      lastName: 'Petit',
      phone: null,
      licenseNumber: 'DRV-003'
    });
    post.flush({ id: 3, firstName: 'Hugo', lastName: 'Petit', phone: null, licenseNumber: 'DRV-003', available: true });

    expect(component.showForm).toBeFalse();
    loadWith([{ id: 3, firstName: 'Hugo', lastName: 'Petit', phone: null, licenseNumber: 'DRV-003', available: true }]);
    expect(component.drivers.length).toBe(1);
  });

  it('should show the backend message when the license already exists', () => {
    loadWith(mockDrivers);

    component.openAddForm();
    component.form = { firstName: 'Hugo', lastName: 'Petit', phone: '', licenseNumber: 'DRV-001', available: true };
    component.saveDriver();

    http.expectOne(r => r.method === 'POST').flush(
      { status: 409, message: 'Driver with license number DRV-001 already exists' },
      { status: 409, statusText: 'Conflict' }
    );

    expect(component.saveError).toBe('Driver with license number DRV-001 already exists');
    expect(component.showForm).toBeTrue();
  });

  it('should toggle availability', () => {
    loadWith(mockDrivers);

    component.toggleAvailability(mockDrivers[0]);

    const patch = http.expectOne('/api/drivers/1/availability');
    expect(patch.request.method).toBe('PATCH');
    expect(patch.request.body).toEqual({ available: false });
    patch.flush({ ...mockDrivers[0], available: false });

    expect(component.drivers.find(d => d.id === 1)?.available).toBeFalse();
  });

  it('should delete a driver after confirmation', () => {
    loadWith(mockDrivers);

    component.askDelete(mockDrivers[0]);
    expect(component.driverToDelete).toEqual(mockDrivers[0]);

    component.confirmDelete();
    const del = http.expectOne('/api/drivers/1');
    expect(del.request.method).toBe('DELETE');
    del.flush(null, { status: 204, statusText: 'No Content' });

    expect(component.driverToDelete).toBeNull();
    loadWith([mockDrivers[1]]);
    expect(component.drivers.length).toBe(1);
  });
    it('should reject an invalid license number format', () => {
    loadWith(mockDrivers);

    component.openAddForm();
    component.form = { firstName: 'Hugo', lastName: 'Petit', phone: '', licenseNumber: 'ABC123', available: true };
    component.saveDriver();

    expect(component.saveError).toContain('format DRV-123');
    http.expectNone(r => r.method === 'POST');
  });

  it('should reject an invalid phone number', () => {
    loadWith(mockDrivers);

    component.openAddForm();
    component.form = { firstName: 'Hugo', lastName: 'Petit', phone: '12345', licenseNumber: 'DRV-003', available: true };
    component.saveDriver();

    expect(component.saveError).toContain('valid French number');
    http.expectNone(r => r.method === 'POST');
  });
});