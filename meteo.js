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
   CONDITIONS MÉTÉO
   ========================================= */
// Open-Meteo utilise des codes numériques
// pour représenter les conditions météo.
// Cette fonction transforme ces codes en texte.

function obtenirCondition(code) {
    const conditions = {
        0: "Ciel dégagé",
        1: "Principalement dégagé",
        2: "Partiellement nuageux",
        3: "Couvert",
        45: "Brouillard",
        48: "Brouillard givrant",
        51: "Bruine légère",
        53: "Bruine modérée",
        55: "Bruine forte",
        61: "Pluie légère",
        63: "Pluie modérée",
        65: "Pluie forte",
        71: "Neige légère",
        73: "Neige modérée",
        75: "Neige forte",
        80: "Averses légères",
        81: "Averses modérées",
        82: "Averses fortes",
        95: "Orage",
        96: "Orage avec grêle",
        99: "Orage avec forte grêle"
    };
    return conditions[code] || "Conditions inconnues";
}
/* =========================================
   ICÔNE MÉTÉO
   ========================================= */

function obtenirIcone(code) {
    if (code === 0 || code === 1) {
        return "fa-solid fa-sun";
    }
    if (code === 2) {
        return "fa-solid fa-cloud-sun";
    }
    if (code === 3) {
        return "fa-solid fa-cloud";
    }
    if (code === 45 || code === 48) {
        return "fa-solid fa-smog";
    }
    if (code >= 51 && code <= 55) {
        return "fa-solid fa-cloud-rain";
    }
    if (code >= 61 && code <= 65) {
        return "fa-solid fa-cloud-showers-heavy";
    }
    if (code >= 71 && code <= 75) {
        return "fa-solid fa-snowflake";
    }
    if (code >= 80 && code <= 82) {
        return "fa-solid fa-cloud-rain";
    }
    if (code >= 95 && code <= 99) {
        return "fa-solid fa-cloud-bolt";
    }
    return "fa-solid fa-cloud";
}


/* =========================================
   RÉCUPÉRATION ET AFFICHAGE DE LA MÉTÉO
   ========================================= */
async function obtenirMeteo() {
    try {
        const reponse = await fetch(url);
        if (!reponse.ok) {
            throw new Error(
                "Impossible de récupérer les données météo."
            );
        }
    
        const donnees = await reponse.json();
        const meteo = donnees.current;

        /* =========================================
           DONNÉES PRINCIPALES
           ========================================= */
        temperatureElement.textContent =
            Math.round(meteo.temperature_2m);
        ressentiElement.textContent =
            Math.round(meteo.apparent_temperature) + " °C";
        ventElement.textContent =
            Math.round(meteo.wind_speed_10m) + " km/h";
        humiditeElement.textContent =
            meteo.relative_humidity_2m + " %";
        pressionElement.textContent =
            Math.round(meteo.surface_pressure) + " hPa";
        visibiliteElement.textContent =
            (meteo.visibility / 1000).toFixed(1) + " km";

        /* =========================================
           VILLE
           ========================================= */
        villeElement.textContent =
            VILLE.nom;

        /* =========================================
           DATE ET HEURE
           ========================================= */
        const heureMeteo =
            new Date(meteo.time);
        heureElement.textContent =
            heureMeteo.toLocaleTimeString(
                "fr-FR",
                {
                    hour: "2-digit",
                    minute: "2-digit"
                }
            );
        
        /* =========================================
           CONDITION ET ICÔNE
           ========================================= */
        const codeMeteo =
            meteo.weather_code;
        conditionElement.textContent =
            obtenirCondition(codeMeteo);
        weatherIcon.className =
            obtenirIcone(codeMeteo);

        /* =========================================
           MASQUER L'ERREUR
           ========================================= */
        erreurElement.style.display =
            "none";
    }
    catch (erreur) {
        // Affiche l'erreur dans la console
        // pour nous aider pendant le développement.
        console.error(
            "Erreur météo :",
            erreur
        );
        // Affiche un message compréhensible
        // directement dans l'application.
        erreurElement.textContent =
            "Impossible de charger la météo. Vérifiez votre connexion internet.";
        erreurElement.style.display =
            "block";
    }
}
// Lancement de l'application
obtenirMeteo();