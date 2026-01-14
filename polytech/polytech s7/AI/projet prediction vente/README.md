# Système de Prédiction des Ventes

Application web Flask pour la prédiction des ventes utilisant la régression linéaire.

## 📋 Fonctionnalités

- ✅ Import de fichiers CSV avec colonnes `date` et `sales`
- ✅ Nettoyage et préparation automatique des données
- ✅ Entraînement d'un modèle de régression linéaire
- ✅ Prédiction des ventes futures (par défaut 7 jours)
- ✅ Affichage des résultats avec graphique interactif
- ✅ Métriques du modèle (R², MAE, RMSE)
- ✅ Export des prédictions en CSV

## 🚀 Installation

1. Installer les dépendances :
```bash
pip install -r requirements.txt
```

2. Lancer l'application :
```bash
python app.py
```

3. Ouvrir votre navigateur à l'adresse : `http://localhost:5000`

## 📊 Format du fichier CSV

Le fichier CSV doit contenir au moins les colonnes suivantes :

- `date` : Date au format YYYY-MM-DD
- `sales` : Valeur numérique des ventes

Exemple :
```csv
date,sales
2024-01-01,100.5
2024-01-02,105.3
2024-01-03,98.7
```

**Note** : L'application accepte aussi les variantes `Date`/`Sales` ou `ventes` pour la colonne des ventes.

## 🎯 Utilisation

1. Cliquer sur "Choisir un fichier CSV" et sélectionner votre fichier
2. Choisir le nombre de jours à prédire (par défaut 7)
3. Cliquer sur "Analyser et Prédire"
4. Consulter les résultats :
   - Métriques du modèle
   - Graphique des prédictions
   - Tableau des prédictions futures
   - Données historiques
5. Exporter les prédictions en CSV si nécessaire

## 📁 Structure du projet

```
.
├── app.py                 # Application Flask principale
├── requirements.txt       # Dépendances Python
├── templates/
│   └── index.html        # Interface utilisateur
├── static/
│   ├── style.css         # Styles CSS
│   └── script.js         # JavaScript côté client
└── uploads/              # Dossier temporaire pour les fichiers (créé automatiquement)
```

## 🔧 Technologies utilisées

- **Flask** : Framework web Python
- **pandas** : Manipulation des données
- **scikit-learn** : Machine Learning (Régression linéaire)
- **matplotlib** : Génération de graphiques
- **numpy** : Calculs numériques

## 📝 Notes

- Les fichiers CSV uploadés sont automatiquement supprimés après traitement
- Les prédictions sont basées sur une régression linéaire simple (jours depuis la première date)
- L'application nécessite au minimum 2 points de données pour fonctionner
