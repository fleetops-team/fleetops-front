import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';

import { Vehicles } from './vehicles';
import { Vehicle } from '../../core/models/vehicle.model';

describe('Vehicles', () => {
  let component: Vehicles;
  let fixture: ComponentFixture<Vehicles>;
  let http: HttpTestingController;

  const mockVehicles: Vehicle[] = [
    { id: 1, registrationNumber: 'AB-123-CD', model: 'Renault Master', capacityKg: 1500, status: 'AVAILABLE' },
    { id: 2, registrationNumber: 'IJ-789-KL', model: 'Ford Transit', capacityKg: 1000, status: 'MAINTENANCE' }
  ];

  function loadWith(vehicles: Vehicle[]): void {
    http.expectOne('/api/vehicles').flush(vehicles);
  }

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Vehicles],
      providers: [provideHttpClient(), provideHttpClientTesting()]
    }).compileComponents();

    fixture = TestBed.createComponent(Vehicles);
    component = fixture.componentInstance;
    http = TestBed.inject(HttpTestingController);
    fixture.detectChanges();
  });

  afterEach(() => http.verify());

  it('should create and load vehicles', () => {
    loadWith(mockVehicles);

    expect(component).toBeTruthy();
    expect(component.vehicles.length).toBe(2);
    expect(component.loading).toBeFalse();
  });

  it('should display an error when loading fails', () => {
    http.expectOne('/api/vehicles').flush('error', { status: 500, statusText: 'Server Error' });

    expect(component.error).toContain('Unable to load vehicles');
    expect(component.loading).toBeFalse();
  });

  it('should filter vehicles by search term', () => {
    loadWith(mockVehicles);

    component.searchTerm = 'transit';

    expect(component.filteredVehicles.length).toBe(1);
    expect(component.filteredVehicles[0].registrationNumber).toBe('IJ-789-KL');
  });

  it('should filter vehicles by status', () => {
    loadWith(mockVehicles);

    component.statusFilter = 'MAINTENANCE';
    expect(component.filteredVehicles.map(v => v.id)).toEqual([2]);

    component.statusFilter = 'AVAILABLE';
    expect(component.filteredVehicles.map(v => v.id)).toEqual([1]);
  });

  it('should create a vehicle and reload the list', () => {
    loadWith([]);

    component.openAddForm();
    component.form = {
      registrationNumber: ' MN-012-OP ',
      model: 'Peugeot Boxer',
      capacityKg: 900,
      status: 'AVAILABLE'
    };
    component.saveVehicle();

    const post = http.expectOne(r => r.method === 'POST' && r.url === '/api/vehicles');
    expect(post.request.body).toEqual({
      registrationNumber: 'MN-012-OP',
      model: 'Peugeot Boxer',
      capacityKg: 900
    });
    const created: Vehicle = { id: 3, registrationNumber: 'MN-012-OP', model: 'Peugeot Boxer', capacityKg: 900, status: 'AVAILABLE' };
    post.flush(created);

    expect(component.showForm).toBeFalse();
    loadWith([created]);
    expect(component.vehicles.length).toBe(1);
  });

  it('should reject a capacity of zero or less', () => {
    loadWith(mockVehicles);

    component.openAddForm();
    component.form = { registrationNumber: 'MN-012-OP', model: '', capacityKg: 0, status: 'AVAILABLE' };
    component.saveVehicle();

    expect(component.saveError).toContain('capacity greater than 0');
    http.expectNone(r => r.method === 'POST');
  });

  it('should show the backend message when the registration already exists', () => {
    loadWith(mockVehicles);

    component.openAddForm();
    component.form = { registrationNumber: 'AB-123-CD', model: '', capacityKg: 900, status: 'AVAILABLE' };
    component.saveVehicle();

    http.expectOne(r => r.method === 'POST').flush(
      { status: 409, message: 'Vehicle with registration number AB-123-CD already exists' },
      { status: 409, statusText: 'Conflict' }
    );

    expect(component.saveError).toBe('Vehicle with registration number AB-123-CD already exists');
    expect(component.showForm).toBeTrue();
  });

  it('should change the status of a vehicle', () => {
    loadWith(mockVehicles);

    component.changeStatus(mockVehicles[0], 'IN_USE');

    const patch = http.expectOne('/api/vehicles/1/status');
    expect(patch.request.method).toBe('PATCH');
    expect(patch.request.body).toEqual({ status: 'IN_USE' });
    patch.flush({ ...mockVehicles[0], status: 'IN_USE' });

    expect(component.vehicles.find(v => v.id === 1)?.status).toBe('IN_USE');
  });

  it('should delete a vehicle after confirmation', () => {
    loadWith(mockVehicles);

    component.askDelete(mockVehicles[0]);
    expect(component.vehicleToDelete).toEqual(mockVehicles[0]);

    component.confirmDelete();
    const del = http.expectOne('/api/vehicles/1');
    expect(del.request.method).toBe('DELETE');
    del.flush(null, { status: 204, statusText: 'No Content' });

    expect(component.vehicleToDelete).toBeNull();
    loadWith([mockVehicles[1]]);
    expect(component.vehicles.length).toBe(1);
  });
    it('should reject an invalid registration format', () => {
    loadWith(mockVehicles);

    component.openAddForm();
    component.form = { registrationNumber: 'ABC123', model: '', capacityKg: 900, status: 'AVAILABLE' };
    component.saveVehicle();

    expect(component.saveError).toContain('format AB-123-CD');
    http.expectNone(r => r.method === 'POST');
  });
});