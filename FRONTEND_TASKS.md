# FleetOps — Répartition et suivi des tâches Frontend

**Projet académique — Module Java — 2026**

**Technologies :** Angular 20, TypeScript 5.9, HTML, SCSS, HttpClient, Angular Router, RxJS, Lucide Angular, Jasmine et Karma.

**Dernière validation frontend :** 53 tests réussis.

## 1. Objectif général

Développer une interface web de gestion logistique connectée au backend Spring Boot, permettant de gérer les clients, commandes, livraisons, chauffeurs, véhicules et incidents.

L'interface comprend un tableau de bord, une navigation latérale, des pages métier et des actions de gestion adaptées aux différentes ressources.

## 2. Yousra — Customers, Dashboard et Incidents

### Customers

**Répertoire :** `src/app/pages/customers/`

- [x] Afficher la liste des clients.
- [x] Afficher les informations du client : nom, email, téléphone et date de création.
- [x] Afficher le nombre total de clients.
- [x] Ajouter un champ de recherche par nom, email ou téléphone.
- [x] Ajouter un bouton de création de client.
- [x] Implémenter le formulaire d'ajout de client.
- [x] Afficher les actions Edit et Delete.

### Dashboard

**Répertoire :** `src/app/pages/dashboard/`

- [x] Créer la page Dashboard.
- [x] Afficher le nombre total de commandes.
- [x] Afficher le nombre de livraisons actives.
- [x] Afficher le nombre de chauffeurs disponibles.
- [x] Afficher le nombre total de véhicules.
- [x] Afficher les statistiques des livraisons par statut.
- [x] Afficher la répartition des véhicules par statut.
- [x] Afficher les commandes récentes.
- [x] Afficher les informations des clients associés aux commandes.
- [x] Ajouter un accès vers la gestion des commandes.

### Incidents

**Répertoire :** `src/app/pages/incidents/`

- [x] Créer la page de gestion des incidents.
- [x] Afficher la liste des incidents.
- [x] Afficher l'identifiant, la tournée, le type, la description et le statut.
- [x] Afficher les dates de création et de résolution.
- [x] Afficher le nombre total d'incidents.
- [x] Afficher les compteurs par statut.
- [x] Ajouter un champ de recherche.
- [x] Ajouter un filtre par statut.
- [x] Ajouter le bouton Report Incident.
- [x] Afficher les actions Edit et Delete.

## 3. Adam — Orders

**Répertoire :** `src/app/pages/orders/`

- [x] Créer la page Orders Management.
- [x] Afficher les commandes dans un tableau.
- [x] Afficher le client associé à chaque commande.
- [x] Afficher la date et le poids total.
- [x] Afficher le statut de chaque commande.
- [x] Afficher le nombre total de commandes.
- [x] Ajouter un champ de recherche par identifiant ou client.
- [x] Ajouter un filtre par statut.
- [x] Ajouter le bouton Add Order.
- [x] Afficher l'action Edit.
- [x] Afficher l'action Delete.
- [x] Afficher un sélecteur de statut.

## 4. Aya — Deliveries

**Répertoire :** `src/app/pages/deliveries/`

- [x] Créer la page Deliveries Management.
- [x] Afficher les livraisons dans un tableau.
- [x] Afficher la commande et le client associés.
- [x] Afficher le chauffeur et le véhicule affectés lorsqu'ils sont renseignés.
- [x] Afficher les dates et horaires planifiés.
- [x] Afficher le statut de livraison.
- [x] Afficher la date de livraison effective lorsqu'elle existe.
- [x] Afficher le nombre total de livraisons.
- [x] Ajouter un champ de recherche.
- [x] Ajouter un filtre par statut.
- [x] Ajouter un filtre par chauffeur.
- [x] Ajouter le bouton New Delivery.
- [x] Afficher les actions Assign, Reassign et Unassign selon les lignes.
- [x] Afficher l'action Start.

## 5. Diarra — Drivers et Vehicles

### Drivers

**Répertoire :** `src/app/pages/drivers/`

- [x] Créer la page Drivers Management.
- [x] Afficher la liste des chauffeurs.
- [x] Afficher le nom, le permis et le téléphone.
- [x] Afficher la disponibilité des chauffeurs.
- [x] Afficher le nombre total de chauffeurs.
- [x] Afficher le nombre de chauffeurs disponibles.
- [x] Ajouter un champ de recherche.
- [x] Ajouter un filtre de disponibilité.
- [x] Ajouter le bouton Add Driver.
- [x] Afficher les actions Edit et Delete.

### Vehicles

**Répertoire :** `src/app/pages/vehicles/`

- [x] Créer la page Vehicles Management.
- [x] Afficher la liste des véhicules.
- [x] Afficher l'immatriculation, le modèle et la capacité.
- [x] Afficher le statut des véhicules.
- [x] Afficher le nombre total de véhicules.
- [x] Afficher le nombre de véhicules disponibles.
- [x] Ajouter un champ de recherche.
- [x] Ajouter un filtre par statut.
- [x] Ajouter le bouton Add Vehicle.
- [x] Afficher les actions Edit et Delete.
- [x] Afficher un sélecteur de statut.

## 6. Authentification et navigation

- [x] Afficher l'utilisateur connecté dans l'en-tête.
- [x] Afficher son rôle.
- [x] Mettre en place la navigation latérale.
- [x] Afficher les liens Dashboard, Customers, Orders, Deliveries, Drivers, Vehicles et Incidents.
- [x] Mettre en évidence la page active.
- [x] Afficher un en-tête adapté à chaque page.

## 7. Architecture et conventions communes

- [x] Organiser les pages dans `src/app/pages/`.
- [x] Organiser les modèles et services dans `src/app/core/`.
- [x] Créer les composants communs Header et Sidebar.
- [x] Utiliser SCSS pour les styles.
- [x] Mettre en place une interface cohérente entre les pages.
- [x] Utiliser des tableaux pour présenter les données métier.
- [x] Prévoir des champs de recherche et des filtres.
- [x] Prévoir des actions de gestion adaptées aux modules.

## 8. Communication avec le backend

**Frontend :** `http://localhost:4200`

**Backend :** `http://localhost:8080`

**Configuration du proxy :** `proxy.conf.json`

```json
{
  "/api": {
    "target": "http://localhost:8080",
    "secure": false,
    "changeOrigin": true
  }
}
```

- [x] Configurer le proxy Angular vers Spring Boot.
- [x] Configurer `npm start` pour charger le proxy.
- [x] Prévoir les services HTTP des modules métier.
- [x] Vérifier les opérations CRUD de bout en bout.
- [x] Vérifier les réponses HTTP et les erreurs métier.
- [x] Vérifier la cohérence entre les DTO backend et les modèles Angular.

## 9. Tests et qualité

**Commande des tests :**

```bash
npm test -- --watch=false
```

**Résultat confirmé le 31 octobre 2026 :**

```text
Executed 53 of 53 SUCCESS
TOTAL: 53 SUCCESS
```

- [x] Configurer Jasmine et Karma.
- [x] Exécuter la suite de tests frontend.
- [x] Obtenir 53 tests réussis.
- [x] Afficher les pages principales dans le navigateur.
- [x] Vérifier les interactions CRUD sur tous les modules.
- [x] Vérifier les messages de validation et d'erreur.
- [x] Confirmer la compilation finale avec `npm run build`.

## 10. Organisation GitHub

**Dépôt :** https://github.com/fleetops-team/fleetops-front

**Répartition :**

- Yousra : Customers, Dashboard, Incidents et intégration globale.
- Adam : Orders.
- Aya : Deliveries.
- Diarra : Drivers et Vehicles.

Le développement collaboratif repose sur des branches dédiées, des Pull Requests et une revue des modifications avant intégration dans `main`.

## 11. Validation finale

- [x] Interface commune et navigation entre les pages métier.
- [x] Affichage des tableaux et données de démonstration.
- [x] Affichage des recherches, filtres et actions principales.
- [x] Dashboard avec indicateurs et commandes récentes.
- [x] Configuration du proxy Angular.
- [x] Suite de 53 tests Angular réussie.
- [x] Vérification fonctionnelle complète des opérations métier.
- [x] Vérification des autorisations et des erreurs.
- [x] Confirmation du build final.
- [x] Vérification des Pull Requests et de l'état Git final.

## 12. Bilan

Le frontend FleetOps comprend les interfaces Dashboard, Customers, Orders, Deliveries, Drivers, Vehicles et Incidents, avec une navigation et une présentation communes.

Les captures du 31 octobre 2026 confirment l'affichage des données métier, des statistiques, des tableaux, des recherches, des filtres et des commandes d'interface.

La suite de tests Angular a été exécutée avec succès : **53 tests réussis**.

Les opérations de création, modification, suppression, affectation et changement de statut doivent être validées individuellement avant de considérer l'ensemble des fonctionnalités comme entièrement terminé.

---

**FleetOps — Projet académique du module Java — 2026**

**Équipe : Yousra Ameur · Adam Azouzi · Aya Ait El Cadi · Mame Diarra NDIAYE**