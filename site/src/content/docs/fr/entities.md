---
title: "Entités créées"
description: "Chaque capteur que crée l'intégration, l'appareil TomTom Général, et chaque attribut d'un signalement."
---

Chaque entrée produit ces entités. Les capteurs sont nommés dans la langue de votre Home Assistant :

| Entité | Exemple d'identifiant | Description |
|---|---|---|
| Capteur de comptage : **Signalements** | `sensor.<entry>_reports` | Combien de signalements livre l'entrée - les plus proches, plafonnés par **Nombre de signalements** ; `in_range` indique combien il y en a en tout. Ses attributs détaillent le compte par type, portent `last_update` et `new` - comptés sur les mêmes signalements livrés, ils concordent donc avec le badge de la carte - et sont le seul endroit où lire les réglages de l'entrée et les chiffres d'un itinéraire en direct : `search_mode`, `new_minutes`, `distance_unit`, et pour un itinéraire en direct `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` et `route_changed`. `incident_details_ok` est false tant que l'entrée se passe d'Incident Details - plus aucune requête chez TomTom, ou la limite du jour atteinte - voir [quand un quota est épuisé](../quota/#quand-un-quota-est-épuisé). |
| Une entité `geo_location` par signalement | `geo_location.<entry>_road_closed_a8` | Créée et supprimée au fil de l'apparition et de la disparition des signalements. Il n'y a pas de réserve fixe d'entités. Nommée d'après le type et la route, ou le lieu où commence le tronçon. |
| Nombre : **Nouveau pendant** | `number.<entry>_new_for` | Pendant combien de minutes un signalement compte comme nouveau. Le même réglage que dans le formulaire d'options, placé là où est listé le capteur qu'il commande. Le modifier est le seul changement qui ne reconstruit **pas** l'entrée. |
| Bouton : **Actualiser** | `button.<entry>_refresh` | Interroge l'entrée immédiatement, quel que soit son intervalle. Identique à l'action `tomtom.refresh`. |
| Capteur de diagnostic : **Dernière mise à jour** | `sensor.<entry>_last_updated` | Quand l'entrée a interrogé ses signalements pour la dernière fois. |
| Capteurs de comptage : **Tous les radars**, **Nouveaux radars** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Combien des signalements livrés viennent de blitzer.de ou de Lufop, et combien d'entre eux ont été signalés dans la fenêtre « nouveau » de l'entrée - les mêmes signalements que compte **Signalements** et qu'affiche la carte : le nombre de nouveaux est donc le badge de la carte. Le nombre de nouveaux vieillit de lui-même, une fois par minute, entre les interrogations. Le compte par source (`blitzer`, `lufop`) et par type en attributs, `in_range` pour le nombre au-delà du plafond, et `sources_ok` : false tant que blitzer.de ou Lufop ne répond pas, et après trois interrogations de ce genre leurs signalements sortent du compte jusqu'à ce que la source réponde. Un radar que les deux sources signalent compte une fois, sous les deux. |
| Itinéraire en direct seulement : **Temps de trajet**, **Retard dû au trafic**, **Longueur de l'itinéraire** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Combien de temps prend l'itinéraire en ce moment, quelle part est du retard, et quelle est sa longueur - voir [Itinéraire (départ/destination)](../route/). |
| Capteur de diagnostic : **Requêtes TomTom ce mois-ci** | `sensor.<entry>_tomtom_requests_this_month` | Chaque requête que cette entrée a envoyée à TomTom pendant ce mois civil, avec le compte par API et le total du mois dernier en attributs. Repart de zéro avec le mois. Un capteur de plus par API à côté, dont **blitzer.de ce mois-ci** une fois cette source activée. |
| Capteurs de diagnostic : **Incident Details ce mois-ci**, **Routing ce mois-ci**, **Geocoding ce mois-ci**, **Tuiles de flux ce mois-ci** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | La même chose, un par API imputée à cette entrée, chacun face à sa propre offre gratuite - les tuiles de flux étant celles qu'une carte a récupérées pendant qu'elle affichait cette entrée. |

## TomTom Général

L'entrée **⚙ TomTom Paramètres** ([Configuration](../setup/#tomtom-paramètres)) porte l'appareil **TomTom Général** avec les totaux de l'installation : toutes les entrées réunies, plus ce qui n'appartient à aucune, la vérification de la clé et les tuiles de flux.

| Entité | Exemple d'identifiant | Description |
|---|---|---|
| **Toutes les requêtes ce mois-ci** | `sensor.tomtom_general_all_requests_this_month` | Chaque requête du mois, avec le compte par API en attributs. |
| Capteur binaire **Quota menacé** | `binary_sensor.tomtom_general_quota_at_risk` | Activé tant qu'il est prévu que l'offre gratuite d'une API s'épuise ce mois-ci, tant que TomTom en déclare une épuisée, et tant que la limite du jour pour Incident Details est atteinte - voir [Quota](../quota/). Les API menacées, et le compte attendu de chaque API d'ici la fin du mois, en attributs ; `used_up` liste celles que TomTom refuse, et `incident_details_day_limit` et `incident_details_day_limit_reached` portent la limite du jour et si elle est atteinte aujourd'hui. |
| **Incident Details ce mois-ci**, **Routing ce mois-ci**, **Geocoding ce mois-ci**, **Reverse Geocoding ce mois-ci**, **Recherche ce mois-ci**, **Tuiles de flux ce mois-ci**, et avec une source activée **blitzer.de ce mois-ci** et **Lufop aujourd'hui** | `sensor.tomtom_general_incident_details_this_month`, ... | Un par API - les six que liste le tableau de bord de TomTom - chacun portant son offre gratuite sous `free_per_month`, avec `remaining` et `used_percent` à côté. |

## L'appareil de l'entrée

Chaque entrée reçoit son propre **appareil**, nommé d'après elle. Le champ **modèle** de l'appareil dit comment elle cherche : `Radius`, `Tracker` ou `Route`. Toutes les entités d'une entrée, marqueurs compris, se regroupent sous cette seule fiche d'appareil.

Chaque `last_update` est le moment où l'entrée a *récupéré* ses données pour la dernière fois, pas celui où elles ont changé pour la dernière fois.

## Attributs d'un signalement

L'entité `geo_location` de chaque signalement porte :

| Attribut | Description |
|---|---|
| `state` | Distance en km (ou en miles). Depuis le point central du secteur, depuis le traqueur, ou - sur un itinéraire - le chemin le long de l'itinéraire depuis son départ jusqu'au début du signalement : les marqueurs se lisent donc comme le trajet, celui-ci au km 3, celui-là au km 23. |
| `source` | `tomtom_<entry>`, le nom affiché en minuscules et sous forme de slug. Permet à une carte géographique de sélectionner une entrée. |
| `area` | Le nom affiché que vous avez donné à cette entrée. |
| `type` | Le type, sous forme de clé - voir [Types de signalement](../kinds/). |
| `type_name` | Le même en toutes lettres, dans la langue du **serveur** sous **Paramètres → Système → Général** : « Travaux » sur un serveur français. |
| `summary` | Le signalement entier en une ligne lisible, pour qu'une carte affiche un champ au lieu de six : `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Le type, la longueur du tronçon, les minutes qu'il coûte, où il se trouve, puis la formulation de TomTom après le tiret. Seuls les chiffres envoyés par TomTom apparaissent. |
| `description` | La formulation propre à TomTom de ce qui se passe, dans la langue du serveur quand elle existe : « Voie fermée ; Voie de gauche fermée ; Chaussée réduite à une voie ; Travaux ». |
| `events` | La même chose sous forme de liste, chaque élément avec le `code` d'événement de TomTom, sa `description` et sa `category`. |
| `id`, `short_id` | L'identifiant de l'incident chez TomTom, et sa fin après le dernier tiret - la forme que nomment les sections d'un itinéraire en direct, et sous laquelle l'entité est classée : la partie qui précède nomme la source dont TomTom tient l'incident et diffère selon les régions. Un signalement de blitzer.de est classé sous l'identifiant de blitzer.de après son premier chiffre - `94657`, ou `98878-T1` pour un second radar au même endroit - et un de Lufop sous l'identifiant de Lufop. L'un comme l'autre va dans la liste noire. |
| `road`, `roads` | Les numéros de route, « A8 / E52 », et sous forme de liste. Vide sur une rue. |
| `from`, `to`, `place` | Où commence et finit le tronçon, comme TomTom les nomme, et les deux en un seul morceau avec la route. |
| `length` | Le tronçon en mètres. |
| `delay`, `delay_minutes` | Ce qu'il coûte : en secondes comme TomTom les envoie, et arrondi à la minute supérieure. Absent quand TomTom n'en donne pas - pour une route barrée, par exemple. Sur un itinéraire, le retard mesuré sur l'itinéraire en ce moment. |
| `speed`, `speed_unit` | Sur le signalement d'un itinéraire, la vitesse à laquelle le trafic traverse le tronçon, dans l'unité de vitesse du système : km/h, ou mph sur un système impérial. |
| `magnitude`, `magnitude_name` | La gravité : `minor`, `moderate`, `major`, `indefinite` (une fermeture) ou `unknown`, et le mot correspondant. |
| `probability` | `certain`, `probable`, `risk_of` ou `improbable`. |
| `created`, `created_at` | Quand TomTom l'a signalé pour la première fois - ou, pour le signalement d'un itinéraire dont les détails n'ont pas encore été demandés, quand cette entrée l'a vu pour la première fois : `2026-10-16 21:25:30` en heure locale, et le même au format ISO 8601. |
| `ends_at` | Quand TomTom s'attend à ce qu'il prenne fin, au format ISO 8601, quand il l'indique. |
| `polyline` | Le tronçon de route, sous forme de polyligne encodée Google. La [carte TomTom](../card/) le dessine comme une bande le long de la route. |
| `end_latitude`, `end_longitude` | L'autre extrémité de ce tronçon ; `latitude` et `longitude` sont son début. |
| `reports`, `last_report_at` | Combien de conducteurs l'ont signalé et quand le dernier l'a fait, pour un signalement de la communauté. |
| `provider`, `providers` | Qui l'a signalé - `tomtom`, `blitzer` ou `lufop` - et chaque source qui le liste. |
| `speed_limit`, `confirmed_at`, `confirmations` | Sur un radar de blitzer.de : sa limite en km/h, quand la communauté l'a confirmé pour la dernière fois et combien de fois. |
| `url` | Un lien vers le signalement. De blitzer.de : la carte de blitzer.de avec le signalement ouvert - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. De TomTom : le planificateur d'itinéraire de TomTom centré sur le tronçon et zoomé pour le contenir - `https://plan.tomtom.com/?p=52.51596,13.28582,12z` ; le planificateur n'a pas de page pour un signalement isolé, c'est donc son emplacement, et le signalement y apparaît quand les infos trafic du planificateur sont activées. Il ne contient pas de langue : le planificateur prend celle du lecteur. Aucun sur un signalement de Lufop. |
| `blitzer_key` | Sur un signalement de blitzer.de : l'identifiant que blitzer.de lui donne, celui que nomment les liens de sa carte. |

L'`icon` de l'entité est celle du type - `mdi:car-multiple` pour un bouchon, `mdi:excavator` pour des travaux - et c'est ce que la carte dessine dans le marqueur et au début d'une entrée de la liste.
