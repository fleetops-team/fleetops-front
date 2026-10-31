# FleetOps — Interface frontend Angular

**Projet académique réalisé dans le cadre du module Java — 2026**

FleetOps est une application web de gestion logistique permettant de centraliser les clients, commandes, livraisons, chauffeurs, véhicules et incidents.

Ce dépôt contient le **frontend Angular** de l'application. Il communique avec une API REST développée en Java 17 et Spring Boot 3.1.3, connectée à une base PostgreSQL 16.

## Équipe du projet

- Yousra Ameur
- Adam Azouzi
- Aya Ait El Cadi
- Mame Diarra NDIAYE

La répartition détaillée des tâches frontend est disponible dans `FRONTEND_TASKS.md`.

## Dépôts GitHub

- **Frontend :** https://github.com/fleetops-team/fleetops-front
- **Backend :** https://github.com/fleetops-team/fleetops-back

Les deux dépôts sont nécessaires pour exécuter l'application complète.

---

## 1. Présentation de l'interface

Le frontend FleetOps fournit une interface web permettant aux administrateurs et responsables logistiques d'accéder aux différentes fonctionnalités de l'application.

### Pages principales

- Connexion.
- Tableau de bord.
- Gestion des clients.
- Gestion des commandes.
- Gestion des livraisons.
- Gestion des chauffeurs.
- Gestion des véhicules.
- Gestion des incidents.

Les actions effectuées depuis l'interface sont transmises au backend via des requêtes HTTP vers les endpoints REST.

## 2. Stack technique

| Technologie | Utilisation |
|---|---|
| Angular 20 | Framework frontend |
| Angular CLI 20.3.16 | Développement et compilation |
| TypeScript 5.9 | Logique applicative |
| HTML / SCSS | SInterface et styles |
| Angular Router | Navigation entre les pages |
| HttpClient | Appels API |
| RxJS 7.8 | Programmation réactive |
| Lucide Angular | Icônes |
| Jasmine / Karma | Tests unitaires |
| npm | Gestion des dépendances |

## 3. Architecture générale

```text
UTILISATEUR
     |
     v
FRONTEND ANGULAR
 localhost:4200
     |
     | HTTP / REST
     v
BACKEND SPRING BOOT
 localhost:8080
     |
     v
POSTGRESQL
 localhost:5433
```

Le frontend est séparé du backend dans deux dépôts GitHub indépendants.

Les composants Angular assurent l'affichage et les interactions utilisateur. Les services permettent de centraliser les appels HTTP vers l'API REST.

Les validations métier et la persistance des données sont assurées par le backend.

### 3.1 Structure du frontend

```text
src/
├── app/
│   ├── core/
│   │   ├── auth/
│   │   ├── models/
│   │   └── services/
│   ├── layout/
│   │   ├── header/
│   │   └── sidebar/
│   ├── pages/
│   │   ├── customers/
│   │   ├── dashboard/
│   │   ├── deliveries/
│   │   ├── drivers/
│   │   ├── incidents/
│   │   ├── login/
│   │   ├── orders/
│   │   └── vehicles/
│   ├── app.config.ts
│   └── app.routes.ts
├── main.ts
└── styles.scss
```

- `core/` : authentification, modèles et services partagés.
- `layout/` : composants communs de l'interface.
- `pages/` : pages fonctionnelles de l'application.
- `app.routes.ts` : configuration des routes Angular.
- `app.config.ts` : configuration générale de l'application.
---

## 4. Installation et démarrage

Cette procédure permet de lancer le frontend sur **Windows, macOS ou Linux**.

### Étape 1 — Installer les prérequis

Les outils suivants sont nécessaires :

| Outil | Version |
|---|---|
| Git | Version récente |
| Node.js | Version compatible avec Angular 20 |
| npm | Version fournie avec Node.js |
| Angular CLI | 20.3.16, utilisé dans le projet |

Vérifier les installations :

```bash
git --version
node --version
npm --version
```

Angular 20 nécessite une version compatible de Node.js. Les plages prises en charge comprennent notamment Node.js 20.19+, 22.12+ ou 24+.

L'installation globale d'Angular CLI n'est pas nécessaire pour utiliser les commandes npm du projet.

### Étape 2 — Cloner le dépôt frontend

```bash
git clone https://github.com/fleetops-team/fleetops-front.git
cd fleetops-front
```

### Étape 3 — Installer les dépendances

Depuis le dossier `fleetops-front` :

```bash
npm install
```

Cette commande installe les dépendances définies dans `package.json`.

### Étape 4 — Démarrer le backend

Le frontend dépend de l'API Spring Boot pour accéder aux données métier.

Avant de lancer Angular, démarrer PostgreSQL et Spring Boot en suivant la procédure du dépôt backend :

https://github.com/fleetops-team/fleetops-back

Le backend doit être accessible sur :

```text
http://localhost:8080
```

### Étape 5 — Démarrer Angular

Dans le dossier `fleetops-front` :

```bash
npm start
```

Ouvrir ensuite :

```text
http://localhost:4200
```

Le serveur de développement recharge automatiquement l'application après modification des fichiers sources.

Si le port 4200 est déjà utilisé, il doit être libéré ou la configuration du serveur adaptée.

### Étape 6 — Accéder à FleetOps

Depuis la page de connexion, utiliser un compte de démonstration.

| Profil | Identifiant |
|---|---|
| Administrateur | `admin@fleetops.com` |
| Responsable logistique | `sophie.martin@fleetops.com` |

Les mots de passe de démonstration sont communiqués séparément à l'enseignant.

Les fonctionnalités accessibles dépendent du rôle de l'utilisateur connecté.

---

## 5. Fonctionnalités de l'interface

### 5.1 Authentification

L'interface permet la connexion et la déconnexion des utilisateurs.

Le backend assure l'authentification par session HTTP, la protection CSRF et le contrôle des autorisations.

### 5.2 Tableau de bord

Le tableau de bord constitue le point d'accès principal aux fonctionnalités logistiques.

### 5.3 Clients

- Consultation des clients.
- Création d'un client.
- Modification des informations.
- Suppression selon les règles métier du backend.

### 5.4 Commandes

- Consultation des commandes.
- Création et modification.
- Suivi des statuts.
- Gestion des actions autorisées selon l'état de la commande.

### 5.5 Livraisons

- Consultation des livraisons.
- Création et modification.
- Affectation d'un chauffeur et d'un véhicule.
- Suivi des statuts et des informations de livraison.

### 5.6 Chauffeurs

- Consultation des chauffeurs.
- Création et modification.
- Consultation de la disponibilité.
- Gestion des actions autorisées.

### 5.7 Véhicules

- Consultation des véhicules.
- Création et modification.
- Suivi des statuts et disponibilités.
- Gestion des actions autorisées.

### 5.8 Incidents

- Consultation des incidents.
- Déclaration et modification.
- Consultation par statut ou tournée selon les fonctionnalités exposées.
- Suivi de la résolution.

---

## 6. Communication avec le backend

Le frontend utilise le proxy de développement Angular défini dans `proxy.conf.json`. Les requêtes commençant par `/api` sont transférées vers `http://localhost:8080`, sans modification du chemin.

Le serveur Angular est lancé avec `npm start`, qui charge automatiquement cette configuration de proxy.

Cette configuration permet aux services Angular d'appeler les endpoints du backend via des chemins relatifs, par exemple `/api/customers`.

Le serveur est démarré avec :

```bash
npm start
```

Cette commande exécute le script défini dans `package.json` :

```bash
ng serve --proxy-config proxy.conf.json
```

Le frontend est accessible sur `http://localhost:4200` et le backend Spring Boot sur `http://localhost:8080`.

Les principales ressources REST du backend utilisent les chemins suivants :

| Module | Endpoint |
|---|---|
| Authentification | `/api/auth` |
| Clients | `/api/customers` |
| Commandes | `/api/orders` |
| Livraisons | `/api/deliveries` |
| Chauffeurs | `/api/drivers` |
| Véhicules | `/api/vehicles` |
| Incidents | `/api/incidents` |

Le proxy permet de transmettre les requêtes configurées vers le backend pendant le développement.

Les validations métier, les autorisations et la persistance des données sont gérées par Spring Boot.

---

## 7. Tests et qualité

### 7.1 Exécuter les tests unitaires

Depuis `fleetops-front` :

```bash
npm test -- --watch=false
```

Cette commande exécute les tests sans laisser le processus en mode surveillance.

**Dernière validation frontend documentée — 30 octobre 2026 :**

```text
TOTAL: 53 SUCCESS
```

### 7.2 Compiler le frontend

```bash
npm run build
```

Cette commande produit les fichiers compilés dans le répertoire de sortie configuré par Angular.

La compilation a été documentée comme réussie lors de la validation du projet.

---

## 8. Organisation et collaboration

Le frontend et le backend sont maintenus dans des dépôts GitHub distincts.

Le travail collaboratif repose sur :

1. Le développement des fonctionnalités.
2. L'intégration avec les endpoints REST.
3. L'exécution des tests.
4. La vérification du fonctionnement des pages.
5. La revue des modifications.
6. L'intégration dans la branche principale.

La séparation frontend/backend facilite la maintenance et la répartition des responsabilités.

---

## 9. Limites et évolutions possibles

La version actuelle est centrée sur la gestion des six modules métier principaux.

Les évolutions possibles comprennent :

- Gestion complète des tournées.
- Optimisation automatique des itinéraires.
- Notifications applicatives.
- Amélioration des outils de suivi et de visualisation.

Ces évolutions ne sont pas considérées comme des fonctionnalités validées de la version actuelle.

---

## 10. Arrêter l'application

Dans le terminal exécutant Angular :

```text
Ctrl + C
```

Le backend Spring Boot et PostgreSQL peuvent être arrêtés séparément en suivant les instructions du README backend.

---

**FleetOps — Projet académique du module Java — 2026**

**Équipe : Yousra Ameur · Adam Azouzi · Aya Ait El Cadi · Mame Diarra NDIAYE**