Météo de Brazzaville

Application météo responsive permettant d’afficher les conditions météorologiques actuelles de Brazzaville grâce à l’API Open-Meteo.

Présentation

Ce projet a été réalisé dans le cadre d’un projet JavaScript intermédiaire.

L’objectif est de récupérer les données météorologiques actuelles de Brazzaville depuis une API externe, de les traiter avec JavaScript et de les afficher dynamiquement dans une interface moderne, sombre et responsive.

Coordonnées utilisées

* Ville : Brazzaville
* Latitude : -4.2634
* Longitude : 15.2429

Fonctionnalités

L’application affiche :

* La température actuelle
* La température ressentie
* La condition météorologique actuelle
* Une icône correspondant à la condition météo
* La vitesse du vent
* Le taux d’humidité
* La pression atmosphérique
* La visibilité
* L’heure de la dernière mise à jour
* Un message d’erreur en cas de problème lors de la récupération des données

Technologies utilisées

* HTML5
* CSS3
* JavaScript
* API Open-Meteo
* Font Awesome

Compétences JavaScript travaillées

Ce projet permet de mettre en pratique :

* fetch()
* Les paramètres d’une URL
* async / await
* La gestion des erreurs avec try / catch
* Le traitement des données JSON
* La manipulation du DOM
* Les fonctions JavaScript
* Les objets JavaScript
* Les template literals

API utilisée

Les données météorologiques sont récupérées grâce à l’API Open-Meteo.

Les principales données utilisées sont :

temperature_2m
relative_humidity_2m
apparent_temperature
weather_code
wind_speed_10m
surface_pressure
visibility

Le weather_code permet également de déterminer automatiquement la condition météorologique et l’icône correspondante.

Structure du projet

meteo-brazzaville/
│
├── index.html
├── style.css
├── meteo.js
├── README.md
│
└── screenshots/
    ├── mobile-375.png
    └── desktop-1280.png

index.html

Contient la structure de l’application météo et les différents éléments HTML utilisés pour afficher les données.

style.css

Contient le design de l’application, le thème sombre et les règles permettant d’adapter l’interface aux différentes tailles d’écran.

meteo.js

Contient la logique JavaScript de l’application :

* Construction de l’URL de l’API
* Récupération des données avec fetch()
* Utilisation de async / await
* Traitement de la réponse JSON
* Affichage des données dans le DOM
* Traduction des codes météo
* Gestion des icônes météo
* Gestion des erreurs avec try / catch

Design responsive

L’application est développée selon une approche mobile-first.

Deux principaux points de rupture sont utilisés :

* 768px
* 1024px

La grille des informations météorologiques passe notamment de 2 colonnes sur mobile à 4 colonnes sur les écrans plus larges.

La température principale utilise également une taille responsive afin de rester lisible sur différents écrans.

## Captures d’écran

### Version mobile — 375 px

![Capture mobile](screenshots/mobile-375.png)

### Version desktop — 1280 px

![Capture desktop](screenshots/desktop-1280.png)

Gestion des erreurs

L’application utilise try / catch pour gérer les erreurs pouvant survenir lors de la récupération des données depuis l’API.

Si la requête échoue ou si l’API ne répond pas correctement, un message d’erreur est affiché directement dans l’interface.

Lancement du projet

Pour lancer le projet, ouvrir le fichier index.html avec un serveur local comme Live Server dans Visual Studio Code.

Le projet doit être lancé avec un serveur local afin de permettre au navigateur de charger correctement les ressources et d’effectuer les requêtes vers l’API.

Améliorations possibles

Plusieurs fonctionnalités pourraient être ajoutées dans une future version :

* Recherche d’une ville
* Géolocalisation de l’utilisateur
* Prévisions météorologiques sur plusieurs jours
* Prévisions horaires
* Sélection de plusieurs villes
* Détection automatique du mode jour/nuit

Auteur

Projet réalisé dans le cadre de ma formation Akieni-Academy  Fullstack Developer.