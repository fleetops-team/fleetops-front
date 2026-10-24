// CONTRAT PROVISOIRE : à synchroniser avec le backend Spring Boot.
// Les champs ci-dessous sont proposés, pas encore validés.

// TODO DIARRA:
// - Confirmer les champs avec l'entité Driver du backend.
// - Ajouter les informations professionnelles nécessaires.
// - Définir les règles de disponibilité.
// - Vérifier les validations côté backend.

export interface Driver {
  id: number;
  name: string;
  phone: string | null;
  available: boolean;
}

export interface DriverRequest {
  name: string;
  phone: string | null;
  available: boolean;
}
