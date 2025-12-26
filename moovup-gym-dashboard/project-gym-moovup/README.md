# Moov'Up Gym Dashboard

Dashboard d'administration pour le complexe sportif Moov'Up avec gestion des clients, machines et statistiques.

## Fonctionnalités

### Rôles
- **Super Admin** : Accès à tous les brands (Lady Moov'Up, Moov'Up, Power Gym)
- **Manager Lady Moov'Up** : Gestion des clients et machines pour Lady Moov'Up
- **Manager Moov'Up** : Gestion des clients et machines pour Moov'Up
- **Manager Power Gym** : Gestion des clients et machines pour Power Gym

### Gestion des Clients
- Affichage de tous les clients avec leurs informations
- Gestion du statut d'accès (Confirmé, En attente, Rejeté)
- Gestion du statut de paiement (Payé, Non payé, En attente)
- Modification des informations clients
- Suppression (soft delete) des clients rejetés
- Filtrage par brand et par statut
- Ajout manuel de clients

### Gestion des Machines
- Ajout de machines par brand
- Machines communes (accessibles à tous les brands)
- Modification et suppression des machines
- Filtrage par brand

### Statistiques
- Graphiques d'inscriptions par mois
- Répartition des clients par brand
- Statut des clients
- Nombre de machines par brand
- Résumé statistique

## Installation

```bash
# Installer les dépendances
npm install

# Lancer le serveur de développement
npm run dev

# Build pour la production
npm run build
```

## Technologies utilisées

- React 18
- Vite
- React Router
- Tailwind CSS
- Recharts (graphiques)
- Lucide React (icônes)
- date-fns (gestion des dates)

## Structure du projet

```
src/
├── components/      # Composants réutilisables
├── constants/       # Constantes (brands, rôles, statuts)
├── context/         # Context API (Auth, Data)
├── pages/           # Pages de l'application
└── App.jsx          # Composant principal
```

## Couleurs par brand

- **Lady Moov'Up** : #513a7e (primary), #ba2f60 (secondary)
- **Moov'Up** : #226e91 (primary), #e17031 (secondary)
- **Power Gym** : #e40613 (primary), #000000 (secondary)

## Notes

- Les données sont stockées dans le localStorage pour la démonstration
- Pour la production, connectez-vous à une API backend
- Le système de soft delete est implémenté (is_active = false)


