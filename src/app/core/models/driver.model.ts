export interface Driver {
  id: number;
  firstName: string;
  lastName: string;
  phone: string | null;
  licenseNumber: string;
  available: boolean;
}

export interface CreateDriverRequest {
  firstName: string;
  lastName: string;
  phone: string | null;
  licenseNumber: string;
}

export interface UpdateDriverRequest extends CreateDriverRequest {
  available: boolean;
}