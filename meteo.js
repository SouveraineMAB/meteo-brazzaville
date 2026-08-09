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
    CONSTRUCTION DE L'URL DE L'API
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
    RÉCUPÉRATION DES DONNÉES JSON
   ========================================= */

async function obtenirMeteo() {

    const reponse = await fetch(url);
    const donnees = await reponse.json();
    const meteo = donnees.current;
    
   /* =========================================
   AFFICHAGE DES DONNÉES MÉTÉO
    ========================================= */
   
    temperatureElement.textContent = Math.round(meteo.temperature_2m);
    ressentiElement.textContent = Math.round(meteo.apparent_temperature) + " °C";
    ventElement.textContent = Math.round(meteo.wind_speed_10m) + " km/h";
    humiditeElement.textContent =  meteo.relative_humidity_2m + " %";
    pressionElement.textContent = Math.round(meteo.surface_pressure) + " hPa";
    visibiliteElement.textContent = (meteo.visibility / 1000).toFixed(1) + " km";
    villeElement.textContent = VILLE.nom;
    const heureMeteo = new Date(meteo.time);
    heureElement.textContent =
        heureMeteo.toLocaleTimeString("fr-FR", {
            hour: "2-digit",
            minute: "2-digit"
        });
    dateElement.textContent =
        heureMeteo.toLocaleDateString("fr-FR", {
            weekday: "long",
            day: "numeric",
            month: "long"
        });

}

// On lance la fonction.
obtenirMeteo();
