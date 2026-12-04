# 🌿 FloraDesk — Gestion de pépinière & météo agricole

Application web en JavaScript Vanilla (ES6+) qui permet à une pépinière de gérer son inventaire de plantes, de suivre ses indicateurs clés et de consulter la météo de sa ville pour adapter l'entretien et l'arrosage.

Projet Front-End — Brief « FloraDesk » (30/11/2026 → 04/12/2026).

## Fonctionnalités

* **Tableau de bord** : nombre de plantes, quantité totale en stock et valeur financière totale (DH), mis à jour automatiquement.
* **Inventaire (CRUD complet)** : chargement initial depuis `plants.js`, ajout dans une modale, modification (modale pré-remplie), suppression avec confirmation (SweetAlert2).
* **Stock critique** : un message d'alerte s'affiche sur la carte quand la quantité est inférieure à 5.
* **Validation Regex** : nom, nom scientifique, quantité (entier), prix (positif, 2 décimales maximum) et URL de l'image. Les champs invalides passent en rouge et une alerte s'affiche.
* **Recherche, filtre, tri** : recherche par nom, filtre par catégorie, tri par nom, prix et quantité.
* **Message de liste vide** : « Aucune carte ne correspond à vos filtres » quand aucun résultat n'est trouvé.
* **Météo par ville** (Open-Meteo, sans clé API) : choix d'une ville du Maroc dans une liste, puis affichage de la température ressentie, du vent et des précipitations.

## Technologies

HTML5 · CSS3 + Bootstrap (CDN) · JavaScript ES6+ (modules, `async/await`) · Axios · SweetAlert2 · API Open-Meteo Forecast · Git / GitHub.

## Architecture

```
FloraDesk/
├── index.html
├── style.css
├── README.md
├── .gitignore
└── js/
    ├── functions.js   # affichage des cartes, CRUD, validation, recherche / filtre / tri, KPIs
    ├── meteo.js       # choix de la ville et affichage de la météo
    ├── meteoApi.js    # requête Axios vers Open-Meteo
    └── plants.js      # données initiales (plantes et villes)
```

## Lancer le projet

Les modules JavaScript (`import` / `export`) ne fonctionnent pas en ouvrant `index.html` directement (`file://`). Il faut un petit serveur local :

* **VS Code** : extension Live Server → clic droit sur `index.html` → *Open with Live Server*.
* **ou en terminal** : `python3 -m http.server 8000`, puis ouvrir http://localhost:8000.

## Scénario de test

1. **Responsive** : tester à 375 px, 768 px et 1440 px.
2. **Validation** : saisir un nom avec des chiffres (`Menthe123`) ou un prix négatif → les champs deviennent rouges et l'ajout est bloqué.
3. **CRUD** : ajouter *Menthe Verte* (15 DH, stock 8), puis modifier le stock à 4 → le message « Stock critique » apparaît.
4. **Météo** : choisir *Agadir*, puis *Berkane* → les valeurs sont mises à jour.
5. **Recherche** : taper `xyz123` → message de liste vide. Puis combiner filtre par catégorie et tri par prix décroissant.

## Captures d'écran

À ajouter : desktop, tablette, mobile, stock critique, météo.

## Auteur

Youssef Balha