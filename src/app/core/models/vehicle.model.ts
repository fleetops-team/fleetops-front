// CONTRAT PROVISOIRE : à synchroniser avec le backend Spring Boot.
// Les champs ci-dessous sont proposés, pas encore validés.

// TODO DIARRA:
// - Confirmer les champs avec l'entité Vehicle du backend.
// - Définir l'unité de capacité.
// - Vérifier l'unicité de l'immatriculation.
// - Définir les règles de disponibilité.

export interface Vehicle {
  id: number;
  registrationNumber: string;
  model: string;
  capacity: number;
  available: boolean;
}

export interface VehicleRequest {
  registrationNumber: string;
  model: string;
  capacity: number;
  available: boolean;
}
