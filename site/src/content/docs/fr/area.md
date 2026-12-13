---
title: "Secteur et traqueur d'appareil"
description: "Les champs d'un secteur et d'un traqueur d'appareil : centre, rayon, types de signalement, limites et intervalle d'actualisation."
---

Un secteur est un point central et un rayon ; un traqueur est le même cercle autour de l'endroit où se trouve un appareil. Les deux se configurent de la même façon.

## Secteur (rayon)

| Champ | Description |
|---|---|
| **Nom affiché** | Nom librement choisi pour cette entrée. Il nomme l'appareil de l'entrée et, à travers lui, chaque identifiant d'entité (`sensor.home_reports`). C'est aussi l'attribut `area` de chaque entité. Le renommer plus tard est sans risque : les entités sont identifiées par l'entrée, pas par son nom. |
| **Secteur** | Déplacez la carte jusqu'au point central voulu, puis ajustez le cercle du rayon. Tout ce qui est à l'intérieur est signalé, selon les interrupteurs sous **Signalements**. Jusqu'à **50 km** - la plus grande boîte à laquelle TomTom répond en une seule requête fait 10 000 km², soit un carré de 100 km de côté. |
| **Signalements** | Une liste de treize, une ligne par type - voir [Types de signalement](../kinds/). Tous cochés par défaut. |
| **Seulement les signalements dont TomTom est sûr** | TomTom note chaque signalement `certain`, `probable`, `risk_of` ou `improbable` : un bouchon mesuré à partir de voitures en mouvement est certain, des travaux déclarés par une autorité routière probables, le signalement isolé d'un conducteur un risque. Activé - par défaut - les deux premiers sont gardés. Désactivé, les incertains viennent aussi. |
| **Embouteillage à partir de ce retard** | Un embouteillage est signalé dès que le retard que TomTom mesure pour lui atteint ce nombre de minutes. Par défaut **0** : chaque embouteillage, même de quelques secondes ; 5 garde ceux qui valent un détour. Un embouteillage pour lequel TomTom n'envoie pas de retard compte comme sans retard. |
| **Nombre de signalements** | Nombre maximal de signalements suivis en même temps sous forme d'entités, les plus proches d'abord. Par défaut 20. Un centre-ville compte des centaines de petites fermetures ; la limite garde la liste des entités lisible. |
| **Intervalle d'actualisation** | Minutes entre deux interrogations. Par défaut **60**, et c'est le nombre à surveiller : chaque interrogation est une requête à Incident Details de TomTom, qui en offre 2 500 gratuites par mois - voir [ce que coûte une interrogation](../quota/#ce-que-coûte-une-interrogation). **0** désactive l'interrogation automatique ; l'entrée ne s'actualise alors que par l'action `tomtom.refresh`. Quelle que soit la valeur, une nouvelle entrée récupère une fois ses données immédiatement, et chaque entrée le fait aussi après un redémarrage. |
| **Compte comme nouveau pendant** | Pendant combien de minutes un signalement compte comme nouveau, pour l'attribut `new` du capteur de comptage et le badge NOUVEAU de la carte. Par défaut 60. **0** désactive le marquage. Aussi sur la page de l'appareil de l'entrée, comme entité nombre. |
| **Seulement ces routes** | Numéros de route séparés par des virgules, `A8, A99, B2`. Seuls les signalements que TomTom classe sous l'un d'eux sont gardés - les autoroutes d'un trajet domicile-travail, par exemple, sans chaque rue adjacente. Comparés sans tenir compte de la casse ni des espaces. Vide garde toutes les routes. |
| **Liste noire** | Identifiants d'incident à laisser de côté, séparés par des virgules. Les applications de TomTom n'affichent jamais d'identifiant ; c'est l'attribut `id` de l'entité d'un signalement - ou `short_id`, sa fin après le dernier tiret - dans les détails de l'entité. |

## Traqueur d'appareil (rayon)

Le même cercle que celui d'un secteur, autour de l'endroit où se trouve un traqueur d'appareil au moment de chaque interrogation. Seuls les traqueurs qui signalent actuellement des coordonnées sont proposés : un traqueur qui ne connaît que maison et absent n'a pas de position autour de laquelle tracer un cercle.

| Champ | Description |
|---|---|
| **Traqueur d'appareil** | Le traqueur à suivre. |
| **Rayon (mètres)** | La largeur du cercle à chercher autour de lui, de 50 à 50 000 m. Par défaut 1000. |

Tout le reste est le formulaire du secteur, champ pour champ. Un traqueur sans position fait échouer l'interrogation - les entités deviennent indisponibles au lieu de signaler un cercle autour de nulle part - et trois interrogations échouées d'affilée déclenchent une réparation qui en nomme la raison.
