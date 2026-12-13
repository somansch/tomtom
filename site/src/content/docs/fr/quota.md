---
title: "Quota"
description: "Ce que coûte chaque interrogation, comment l'intégration compte, quand elle avertit, et ce qui se passe une fois un quota épuisé."
---

L'offre gratuite de TomTom est un nombre de requêtes par API et par mois. L'intégration compte chaque requête qu'elle envoie, avertit avant que les requêtes d'un mois ne s'épuisent, peut plafonner ce qu'une journée dépense, et garde chaque entrée en fonctionnement quand une API n'en a plus.

## Ce que coûte une interrogation

| API | Utilisée pour | Gratuites par mois |
|---|---|---|
| Traffic Incident Details | les signalements d'un secteur ou d'un traqueur : une requête par interrogation, une de plus par 10 000 km² de recherche. Sur un itinéraire, une pour cinq nouveaux signalements, demandée une seule fois | **2 500** |
| Routing | un itinéraire en direct et les signalements qui s'y trouvent : une requête par interrogation dans ses heures ; dans le planificateur de la carte, une pour l'aperçu et une à l'enregistrement (deux avec le retour) | 20 000 |
| Search (Geocoding) | les adresses avec lesquelles un itinéraire est configuré ; l'unique recherche qui vérifie la clé | 20 000 |
| Search API | les suggestions pendant la saisie d'une adresse dans le planificateur de la carte : une requête par pause (à partir de trois lettres) | **2 500** |
| Traffic Flow raster tiles | le flux sur le plan de la carte : quelques-unes par vue, récupérées à nouveau à chaque interrogation de l'entrée tant que quelqu'un regarde | 200 000 |

Les 2 500 d'Incident Details sont celles autour desquelles planifier : cela fait environ trois interrogations par heure pour toutes les entrées de l'installation réunies. Avec l'heure par défaut, un secteur en dépense environ 720 par mois ; un itinéraire en direct seulement ce que coûtent ses nouveaux signalements, puisque les signalements eux-mêmes viennent avec la requête Routing. Chaque formulaire indique ce que coûte son entrée. Ce que TomTom facture au-delà de l'offre gratuite figure sur sa [page de tarifs](https://developer.tomtom.com/pricing).

Ce qui limite le compte :

- **Un intervalle d'actualisation plus long** pour un secteur ou un traqueur : chaque interrogation est une requête Incident Details. Avec **0**, l'entrée n'est récupérée que lorsque l'action `tomtom.refresh` le demande.
- **Des jours et des heures sur un itinéraire** : en dehors, rien n'est récupéré.
- **Récupérer les détails des signalements** désactivé sur un itinéraire, ou **Minutes entre les demandes de détails** en dessous - voir [Itinéraire (départ/destination)](../route/).
- **Le flux de trafic sur moins de cartes** : ses tuiles ont leur propre quota.

## Tenir le compte

Chaque entrée porte un capteur **Requêtes TomTom ce mois-ci**, avec le compte par API en attributs, et un capteur par API à côté. L'appareil **TomTom Général** a la même chose pour toutes les entrées réunies : la dépense du mois se trouve donc sur la page de l'appareil et dans l'historique - voir [Entités créées](../entities/). Ils comptent ce que cette intégration demande : une clé utilisée aussi ailleurs affiche davantage chez TomTom.

![Les capteurs de diagnostic de TomTom Général : toutes les requêtes ce mois-ci, un compteur par API avec blitzer.de et les tuiles de flux, Lufop aujourd'hui, et Quota menacé qui indique OK](../../../assets/docs/tomtom-quota-check.png)

## L'avertissement avant l'épuisement du mois

À partir du huitième jour du mois, le compte de chaque API est projeté à la fin du mois au rythme tenu jusque-là, avec la longueur propre du mois. L'avertissement vient en deux étapes, chacune sous forme de réparation sous **Paramètres → Système → Corrections** qui nomme l'API et les chiffres - « 14200 des 20000 requêtes Routing gratuites après 18 jours ; à ce rythme, environ 24500 d'ici la fin du mois » :

| Étape | Quand | Réparation |
|---|---|---|
| Première | La projection atteint une part de l'offre gratuite - 80 % sauf réglage contraire. | **Les requêtes Routing du mois se raréfient** |
| Seconde | La projection atteint toute l'offre. | **Le quota Routing ne tiendra pas le mois** |

Les deux disparaissent d'elles-mêmes dès que le rythme baisse, et avec le nouveau mois. Le capteur **Quota menacé** de TomTom Général est activé pendant les deux, pour une automatisation qui transmet l'information, et la projection figure sur chaque capteur par API sous `projected_month`.

## La limite du jour pour Incident Details

Un avertissement n'arrête rien ; la limite du jour, si. **Requêtes Incident Details par jour, au maximum** compte toutes les entrées réunies, de minuit à minuit UTC. Une fois la limite atteinte, plus aucune requête Incident Details n'est envoyée jusqu'au lendemain - avec le même effet qu'[un quota épuisé](#quand-un-quota-est-épuisé) - et la réparation **Les requêtes Incident Details du jour sont épuisées** nomme le compte, la limite et l'heure à laquelle elle prend fin dans votre fuseau horaire. **Quota menacé** est activé entre-temps.

**80** sauf réglage contraire, ce qui fait tenir les 2 500 tout le mois ; **0** signifie aucune limite. Un seul secteur interrogé toutes les 15 minutes en fait 96 par jour : allongez son intervalle, ou augmentez le nombre.

## Quand un quota est épuisé

TomTom compte par API, et répond *insufficient funds* à celle qui n'a plus de requêtes tandis que les autres continuent de répondre. Ce n'est pas une clé refusée : l'intégration déclenche la réparation **TomTom n'a plus de requêtes Incident Details disponibles**, avec l'API et le compte du mois, et chaque entrée continue de fonctionner avec ce qu'elle reçoit encore.

| Entrée | Sans Incident Details |
|---|---|
| Secteur, traqueur | Aucun signalement TomTom. Les radars des autres sources et le flux de trafic restent. |
| Itinéraire | L'itinéraire, son temps de trajet et ses signalements restent. Les nouveaux signalements arrivent tels que l'itinéraire lui-même les nomme - type, lieu et retard - sans le tronçon entier, les numéros de route, la formulation de TomTom et ses horaires. |

- Le capteur **Signalements** de l'entrée indique `incident_details_ok: false` pendant ce temps, et la [carte](../card/) le dit au-dessus de sa liste.
- L'API est interrogée à nouveau avec la prochaine requête qui lui est destinée, au plus tôt une heure après le refus. La réparation disparaît avec la première réponse, et les signalements qui reviennent avec elle ne sont pas annoncés comme nouveaux.
- Sans Routing, un itinéraire ne peut pas être calculé : son interrogation échoue - voir [quand une requête échoue](#quand-une-requête-échoue).

![La carte sur un itinéraire de Marietta au centre d'Atlanta avec son temps de trajet, son plan et un signalement de travaux, et au-dessus de la liste la ligne : Les nouveaux signalements arrivent sans détails : les requêtes Incident Details sont épuisées pour l'instant](../../../assets/docs/tomtom-card-quota-reached.png)

## Réglages du quota

**TomTom Paramètres → Configurer → Alerte de quota** comporte deux sections, toutes deux repliées tant qu'on ne les ouvre pas :

| Section | Champ | Par défaut | Ce qu'il fait |
|---|---|---|---|
| **TomTom** | **Avertir quand les requêtes du mois se raréfient ou ne tiendront pas** | activé | Les deux étapes de [l'avertissement du mois](#lavertissement-avant-lépuisement-du-mois). |
| **TomTom** | **Avertir à partir de cette part des requêtes du mois** | 80 % | Là où commence la première étape ; à 100 %, les deux étapes n'en font qu'une. Une installation antérieure à la 1.1.0 garde les 100 % qu'elle avait. |
| **TomTom** | **Requêtes Incident Details par jour, au maximum** | 80 | [La limite du jour](#la-limite-du-jour-pour-incident-details) ; 0 signifie aucune limite. |
| **Lufop** | **Avertir quand les requêtes du jour se raréfient ou sont épuisées** | activé | La même chose pour le jour de Lufop - voir [Sources de données](../data-sources/). |
| **Lufop** | **Avertir à partir de cette part des requêtes du jour** | 80 % | Là où commence la première étape de Lufop ; la seconde vient quand toutes les requêtes du jour sont utilisées. |

Les interrupteurs concernent les avertissements. Un quota que TomTom déclare épuisé et une limite du jour atteinte sont signalés quoi qu'ils indiquent.

## Quand une requête échoue

Une requête que TomTom refuse fait échouer l'interrogation là où l'entrée ne peut pas s'en passer - une clé qui ne fonctionne plus, ou un itinéraire sans requêtes Routing restantes. Trois interrogations échouées d'affilée déclenchent une réparation sous **Paramètres → Système → Corrections** qui en nomme la raison.

TomTom limite aussi une clé gratuite à cinq requêtes par seconde, toutes API confondues. L'intégration fait passer toutes les requêtes de l'installation par une seule porte, quatre par seconde et quatre en cours au maximum : un redémarrage qui lance toutes les entrées à la fois reste ainsi dans cette limite.
