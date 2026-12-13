---
title: "Planifier un itinéraire"
description: "Le planificateur de la carte : choisir les lieux, calculer l'itinéraire avec son trafic, et l'enregistrer comme entrée."
---

La carte calcule un itinéraire sur-le-champ : choisissez les lieux, voyez le chemin avec son trafic et ses signalements, et gardez-le comme entrée s'il en vaut la peine.

## Les lieux

**+ Nouvel itinéraire** à la fin de la liste déroulante des entrées ouvre un planificateur en dessous : départ, autant d'étapes que vous voulez et destination. Chacun est la position d'une entité, une zone, le centre de la carte géographique ou une adresse avec des suggestions pendant la saisie - de partout, pas seulement de votre pays, et jamais influencées par la position de votre domicile. Inversez les extrémités, ajoutez ou supprimez des étapes.

![Le choix du lieu dans le planificateur : la position d'une entité, une zone, le centre de la carte géographique ou une adresse](../../../assets/docs/tomtom-card-new-route.png)

## Calculer

**Calculer** dessine l'itinéraire du moment de TomTom avec son flux de trafic - vert là où le trafic est fluide, jaune, orange ou rouge là où TomTom évalue un retard, gris là où c'est fermé - dans une bordure orange, avec son temps de trajet et son retard. Les signalements qui s'y trouvent prennent la place de ceux de l'entrée : sur la carte géographique, en symboles le long de l'itinéraire, et dans la liste, avec leur distance le long de celui-ci depuis le départ. Si blitzer.de ou Lufop est activé, leurs radars et contrôles le long de l'itinéraire en font partie, demandés avec les types que les valeurs par défaut des nouveaux itinéraires activent pour chaque source.

**Abandonner**, ou fermer le planificateur, ramène l'itinéraire ou le cercle de l'entrée et ses signalements.

![Un itinéraire planifié de Sweetwater au port de Miami, en Floride, dessiné avec son flux de trafic dans une bordure orange, avec son temps de trajet, son retard, sa longueur et deux signalements, un bouchon et des travaux, prêt à être enregistré comme entrée d'itinéraire](../../../assets/docs/tomtom-card-new-route-FL.png)

## Enregistrer comme itinéraire

**Enregistrer comme itinéraire** en fait une entrée d'itinéraire, avec les valeurs par défaut sous [TomTom Paramètres](../setup/#tomtom-paramètres), et la carte passe dessus dès que sa première interrogation est arrivée. Le bouton est là pour les administrateurs, ceux que Home Assistant autorise à créer une entrée ; tous les autres obtiennent l'itinéraire et ses chiffres sans lui.

Dans le format paysage, le planificateur se trouve à côté de la carte géographique, au-dessus de la liste. Le format minimal n'en a pas. Ce que coûtent un aperçu et un itinéraire enregistré figure sous [ce que coûte une interrogation](../quota/#ce-que-coûte-une-interrogation).
