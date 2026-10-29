export type VehicleStatus = 'AVAILABLE' | 'IN_USE' | 'MAINTENANCE';

export interface Vehicle {
  id: number;
  registrationNumber: string;
  model: string | null;
  capacityKg: number;
  status: VehicleStatus;
}

export interface CreateVehicleRequest {
  registrationNumber: string;
  model: string | null;
  capacityKg: number;
}

export interface UpdateVehicleRequest extends CreateVehicleRequest {
  status: VehicleStatus;
}