// CONTRAT PROVISOIRE : à synchroniser avec le backend Spring Boot.
// Les champs ci-dessous sont proposés, pas encore validés.

// TODO YOUSRA:
// - Confirmer les champs avec l'entité Incident du backend.
// - Ajouter le type, la gravité et les dates si nécessaires.
// - Définir les statuts et les règles de résolution.
// - Prévoir la consultation des incidents d'une livraison.

export interface Incident {
  id: number;
  deliveryId: number;
  description: string;
  status: string;
}

export interface IncidentRequest {
  deliveryId: number;
  description: string;
  status: string;
}
