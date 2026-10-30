
export type IncidentStatus = 'OPEN' | 'IN_PROGRESS' | 'RESOLVED';

export interface Incident {
  id: number;
  routeId: number;
  type: string;
  description: string;
  status: IncidentStatus;
  createdAt: string;
  resolvedAt: string | null;
}

export interface CreateIncidentRequest {
  routeId: number;
  type: string;
  description: string;
}

export interface UpdateIncidentRequest {
  type: string;
  description: string;
  status: IncidentStatus;
}
