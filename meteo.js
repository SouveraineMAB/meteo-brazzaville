/* =========================================
   CONFIGURATION DE LA VILLE
   ========================================= */

const VILLE = {
    nom: "Brazzaville",
    latitude: -4.2634,
    longitude: 15.2429
};

/* =========================================
   RECUPERATION DES ELEMENTS HTML
   ========================================= */

const villeElement = document.getElementById("ville");
const dateElement = document.getElementById("date");
const temperatureElement = document.getElementById("temperature");
const conditionElement = document.getElementById("condition");
const ressentiElement = document.getElementById("ressenti");
const ventElement = document.getElementById("vent");
const humiditeElement = document.getElementById("humidite");
const pressionElement = document.getElementById("pression");
const visibiliteElement = document.getElementById("visibilite");
const heureElement = document.getElementById("heure");
const erreurElement = document.getElementById("erreur");
const weatherIcon = document.getElementById("weather-icon");

/* =========================================
   3. CONSTRUCTION DE L'URL DE L'API
   ========================================= */

const url =
    `https://api.open-meteo.com/v1/forecast` +
    // Coordonnées de la ville
    `?latitude=${VILLE.latitude}` +
    `&longitude=${VILLE.longitude}` +
    // Données météo actuelles que nous voulons récupérer
    `&current=temperature_2m` +
    `,relative_humidity_2m` +
    `,apparent_temperature` +
    `,weather_code` +
    `,wind_speed_10m` +
    `,surface_pressure` +
    `,visibility` +
    // Fuseau horaire de Brazzaville
    `&timezone=Africa%2FBrazzaville`;

/* =========================================
   4. ENVOI DE LA REQUÊTE À L'API
   ========================================= */
// fetch() permet d'envoyer une requête
// vers l'adresse de notre API.
fetch(url)
    .then(function(reponse) {
        // On affiche la réponse reçue par l'API
        // dans la console pour pouvoir l'observer.
        console.log(reponse);
    });

