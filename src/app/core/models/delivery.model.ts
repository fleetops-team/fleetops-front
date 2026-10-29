export type DeliveryStatus = 'PENDING' | 'PLANNED' | 'IN_PROGRESS' | 'DELIVERED' | 'FAILED';

export interface Delivery {
  id: number;
  orderId: number;
  customerName: string;
  deliveryAddressId: number;
  driverId: number | null;
  driverName: string | null;
  vehicleId: number | null;
  vehicleRegistrationNumber: string | null;
  status: DeliveryStatus;
  plannedDate: string;
  timeWindowStart: string;
  timeWindowEnd: string;
  deliveredAt: string | null;
}

export interface DeliveryRequest {
  orderId: number;
  plannedDate: string;
  timeWindowStart: string;
  timeWindowEnd: string;
}

export interface DeliveryAssignmentRequest {
  driverId: number;
  vehicleId: number;
}

export interface DeliveryStatusRequest {
  status: DeliveryStatus;
}

export interface DeliveryFilters {
  driverId?: number | null;
  status?: DeliveryStatus | null;
}

export interface OrderOption {
  id: number;
  status?: string;
  customerName?: string;
  customer?: { name?: string };
}

export interface DriverOption {
  id: number;
  name?: string;
  firstName?: string;
  lastName?: string;
  available?: boolean;
}

export interface VehicleOption {
  id: number;
  registrationNumber?: string;
  model?: string;
  status?: string;
  available?: boolean;
}
