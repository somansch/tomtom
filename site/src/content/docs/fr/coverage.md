---
title: "Dans le monde"
description: "Où TomTom, blitzer.de et Lufop signalent, et à quoi s'attendre là où ils ne le font pas."
---

L'intégration et sa carte parlent 30 langues, partout. Ce qui remplit la liste dépend de l'endroit où se trouve le secteur ou l'itinéraire, car chaque source signale dans ses propres pays :

| Source | Où elle signale |
|---|---|
| **TomTom** | Bouchons, fermetures, travaux et accidents dans plus de 70 pays - la majeure partie de l'Europe, les États-Unis et le Canada, une grande partie de l'Asie et du Moyen-Orient, l'Australie et la Nouvelle-Zélande, des parties de l'Afrique et de l'Amérique latine ; voir la [couverture](https://docs.tomtom.com/traffic-api/documentation/tomtom-maps/v1/product-information/market-coverage) de TomTom. Les itinéraires et les temps de trajet fonctionnent partout où TomTom a des cartes. Non couverts par la Traffic API qu'utilise cette intégration : le Japon et la Chine. La Corée du Sud n'est servie que par un point d'accès coréen distinct que l'intégration n'utilise pas. |
| **blitzer.de** | Radars et contrôles, surtout en Allemagne et dans le reste de l'Europe, avec des radars plus lointains aussi - à Dubaï, par exemple. Aucun au Japon. |
| **Lufop** | Les 24 pays de sa liste : la majeure partie de l'Europe, le Royaume-Uni, le Canada, l'Australie, la Nouvelle-Zélande, le Maroc et les Émirats arabes unis. Son offre gratuite est prévue pour la France, la Belgique et la Suisse ; une offre payante ouvre le reste. |

Un itinéraire au Japon affiche donc son temps de trajet et sa longueur, et une liste vide. L'arabe et l'hébreu se lisent de droite à gauche, carte comprise.

![La carte en arabe, lue de droite à gauche : un itinéraire à Dubaï avec son temps de trajet, un bouchon de TomTom et des radars feu rouge et de vitesse de blitzer.de et Lufop](../../../assets/docs/tomtom-card-dubai.png)

![La carte en japonais : un itinéraire de Yokohama à la gare de Tokyo avec son temps de trajet et sa longueur, et aucun signalement, puisque la Traffic API de TomTom ne couvre pas le Japon](../../../assets/docs/tomtom-card-japan.png)

Vous connaissez une source avec une API publique pour un pays que ces trois laissent vide ? Les suggestions sont les bienvenues sous forme de [demande de fonctionnalité](https://github.com/somansch/tomtom/issues).
