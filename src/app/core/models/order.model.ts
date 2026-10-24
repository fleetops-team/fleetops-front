// CONTRAT PROVISOIRE : à synchroniser avec le backend Spring Boot.
// Les champs ci-dessous sont proposés, pas encore validés.

// TODO ADAM:
// - Confirmer les champs avec l'entité Order du backend.
// - Définir les statuts autorisés (ex. PENDING, CONFIRMED, CANCELLED).
// - Ajouter les champs métier nécessaires (adresse, description, etc.).
// - Vérifier les champs réellement renvoyés par l'API.

export interface Order {
  id: number;
  customerId: number;
  status: string;
  createdAt: string;
}

export interface OrderRequest {
  customerId: number;
  status: string;
}
