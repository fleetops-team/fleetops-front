# FleetOps — Répartition des tâches Frontend

**Technologies :** Angular, TypeScript, HTML, SCSS, HttpClient, REST API  
**Date limite interne :** 30 octobre 2026  

## 1. Objectif général

Développer une interface de gestion de flotte et de livraisons, connectée au backend Spring Boot.

Toutes les pages doivent respecter la structure, la navigation, le design et les conventions du module Customers existant.

Ne pas recréer les composants Angular : ils existent déjà dans `src/app/pages/`.

Les modèles et services communs ont été préparés dans `src/app/core/`.

**Important :** les contrats TypeScript sont provisoires. Chaque membre doit confirmer les champs, les statuts et les endpoints avec son module backend avant de connecter les pages.

## 2. Yousra — Customers, Dashboard et Incidents

### Customers

Fichiers existants :

- `src/app/pages/customers/customers.ts`
- `src/app/pages/customers/customers.html`
- `src/app/pages/customers/customers.scss`
- `src/app/pages/customers/customers.spec.ts`

Fonctionnalités :

- [x] Afficher la liste des clients depuis PostgreSQL via l'API.
- [x] Rechercher et filtrer les clients.
- [x] Ajouter un client avec un formulaire.
- [ ] Modifier un client.
- [ ] Supprimer un client avec confirmation.
- [ ] Finaliser les validations et messages d'erreur.
- [ ] Compléter les tests.

### Dashboard

Fichiers : `src/app/pages/dashboard/`

- [ ] Afficher le nombre total de clients.
- [ ] Afficher le nombre de commandes.
- [ ] Afficher le nombre de livraisons.
- [ ] Afficher le nombre de chauffeurs et véhicules.
- [ ] Afficher les incidents ouverts.
- [ ] Connecter les statistiques aux API réelles.
- [ ] Gérer les états de chargement et les erreurs.

### Incidents

Fichiers :

- `src/app/pages/incidents/incidents.ts`
- `src/app/pages/incidents/incidents.html`
- `src/app/pages/incidents/incidents.scss`
- `src/app/pages/incidents/incidents.spec.ts`
- `src/app/core/models/incident.model.ts`
- `src/app/core/services/incident.service.ts`

TODO :

- [ ] Afficher la liste des incidents.
- [ ] Créer un incident associé à une livraison.
- [ ] Afficher le détail d'un incident.
- [ ] Modifier un incident.
- [ ] Résoudre un incident.
- [ ] Filtrer par statut.
- [ ] Afficher les messages de succès et d'erreur.
- [ ] Ajouter les tests.

## 3. Adam — Orders

Fichiers :

- `src/app/pages/orders/orders.ts`
- `src/app/pages/orders/orders.html`
- `src/app/pages/orders/orders.scss`
- `src/app/pages/orders/orders.spec.ts`
- `src/app/core/models/order.model.ts`
- `src/app/core/services/order.service.ts`

TODO :

- [ ] Vérifier les champs du modèle Order avec le backend.
- [ ] Afficher les commandes dans un tableau.
- [ ] Afficher le client associé à chaque commande.
- [ ] Créer une commande pour un client existant.
- [ ] Modifier une commande.
- [ ] Supprimer une commande si les règles métier le permettent.
- [ ] Modifier le statut d'une commande.
- [ ] Rechercher et filtrer les commandes.
- [ ] Ajouter les validations des formulaires.
- [ ] Gérer les états de chargement, succès et erreur.
- [ ] Ajouter les tests Angular.

## 4. Aya — Deliveries

Fichiers :

- `src/app/pages/deliveries/deliveries.ts`
- `src/app/pages/deliveries/deliveries.html`
- `src/app/pages/deliveries/deliveries.scss`
- `src/app/pages/deliveries/deliveries.spec.ts`
- `src/app/core/models/delivery.model.ts`
- `src/app/core/services/delivery.service.ts`

TODO :

- [ ] Vérifier les champs du modèle Delivery avec le backend.
- [ ] Afficher la liste des livraisons.
- [ ] Créer une livraison liée à une commande.
- [ ] Affecter un chauffeur disponible.
- [ ] Affecter un véhicule disponible.
- [ ] Afficher les informations de la commande, du chauffeur et du véhicule.
- [ ] Modifier le statut d'une livraison.
- [ ] Enregistrer la livraison effective.
- [ ] Filtrer les livraisons par statut.
- [ ] Afficher les erreurs d'affectation.
- [ ] Ajouter les tests Angular.

## 5. Diarra — Drivers et Vehicles

### Drivers

Fichiers : `src/app/pages/drivers/`, `driver.model.ts`, `driver.service.ts`

TODO :

- [ ] Vérifier le modèle Driver avec le backend.
- [ ] Afficher la liste des chauffeurs.
- [ ] Ajouter un chauffeur.
- [ ] Modifier un chauffeur.
- [ ] Supprimer un chauffeur si autorisé.
- [ ] Afficher sa disponibilité.
- [ ] Modifier sa disponibilité selon les règles métier.
- [ ] Rechercher et filtrer les chauffeurs.
- [ ] Ajouter les validations et tests.

### Vehicles

Fichiers : `src/app/pages/vehicles/`, `vehicle.model.ts`, `vehicle.service.ts`

TODO :

- [ ] Vérifier le modèle Vehicle avec le backend.
- [ ] Afficher la liste des véhicules.
- [ ] Ajouter un véhicule.
- [ ] Modifier un véhicule.
- [ ] Supprimer un véhicule si autorisé.
- [ ] Afficher l'immatriculation, le modèle et la capacité.
- [ ] Afficher et gérer la disponibilité.
- [ ] Rechercher et filtrer les véhicules.
- [ ] Ajouter les validations et tests.

## 6. Structure obligatoire pour chaque page

Chaque page doit contenir :

1. **En-tête :** titre, description et bouton d'ajout si pertinent.
2. **Zone de recherche et filtres :** recherche par texte et filtres métier.
3. **Tableau :** données provenant du backend, avec colonnes cohérentes.
4. **Actions :** consulter, modifier, supprimer ou actions métier autorisées.
5. **Formulaire :** création et modification avec validation.
6. **États de l'interface :** chargement, aucune donnée, succès et erreur.
7. **Design :** mêmes couleurs, espacements, boutons, cartes et modales que Customers.

### Rôle des fichiers

- `page.ts` : logique du composant, chargement, actions et formulaires.
- `page.html` : affichage de l'interface.
- `page.scss` : styles cohérents avec Customers.
- `page.spec.ts` : tests du composant.
- `module.model.ts` : interfaces TypeScript.
- `module.service.ts` : appels HTTP vers Spring Boot.

Ne pas mettre les appels HTTP directement dans les templates HTML.

Ne pas dupliquer les données statiques pour simuler un backend fonctionnel.

## 7. Contrats API et intégration

Avant l'implémentation, valider avec les responsables backend :

- Les noms exacts des champs JSON.
- Les types et identifiants.
- Les statuts autorisés.
- Les relations entre les entités.
- Les routes HTTP et les méthodes autorisées.
- Le format des erreurs et validations.

Les services préparés utilisent provisoirement :

- `/api/orders`
- `/api/deliveries`
- `/api/drivers`
- `/api/vehicles`
- `/api/incidents`

Ces chemins doivent correspondre aux contrôleurs Spring Boot.

Les opérations métier spécifiques peuvent nécessiter des endpoints supplémentaires.

## 8. Organisation GitHub

Chaque membre crée sa branche depuis `main` à jour :

- Yousra : `yousra/frontend-incidents`
- Adam : `adam/frontend-orders`
- Aya : `aya/frontend-deliveries`
- Diarra : `diarra/frontend-drivers-vehicles`

Règles :

- Ne pas développer directement sur `main`.
- Ne pas modifier les pages des autres sans coordination.
- Ne pas modifier la navigation ou les styles globaux sans accord.
- Faire des commits clairs.
- Ouvrir une Pull Request vers `main`.
- Vérifier les tests et le build avant la Pull Request.
- Faire relire les modifications avant fusion.

## 9. Critères de validation

Une fonctionnalité est terminée lorsque :

- [ ] La page respecte le design commun.
- [ ] Les données proviennent réellement du backend.
- [ ] Les actions fonctionnent avec PostgreSQL.
- [ ] Les formulaires sont validés.
- [ ] Les erreurs sont correctement affichées.
- [ ] Les tests nécessaires passent.
- [ ] `npm run build` réussit.
- [ ] La Pull Request a été relue et fusionnée.

## 10. Coordination finale

Yousra assure l'intégration globale :

- Vérifier les connexions frontend/backend.
- Vérifier la cohérence de la navigation.
- Tester les principaux parcours utilisateur.
- Contrôler les Pull Requests.
- Mettre à jour le README.
- Documenter l'utilisation du Skill IA.
- Préparer la démonstration finale.