// CONTRAT PROVISOIRE : à synchroniser avec le backend Spring Boot.
// Les champs ci-dessous sont proposés, pas encore validés.

// TODO AYA:
// - Confirmer les champs avec l'entité Delivery du backend.
// - Définir les statuts de livraison.
// - Prévoir les dates de départ et de livraison si nécessaires.
// - Gérer l'affectation d'un chauffeur et d'un véhicule disponibles.

export interface Delivery {
  id: number;
  orderId: number;
  driverId: number | null;
  vehicleId: number | null;
  status: string;
}

export interface DeliveryRequest {
  orderId: number;
  driverId: number | null;
  vehicleId: number | null;
  status: string;
}
