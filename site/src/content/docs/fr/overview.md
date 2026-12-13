---
title: "Vue d'ensemble"
description: "Ce que l'intégration TomTom apporte à Home Assistant, à qui elle s'adresse, et le démarrage rapide."
---

Pour savoir ce qui vous attend sur la route, il faut d'habitude ouvrir une application sur le téléphone. Cette intégration amène les signalements de trafic de TomTom dans Home Assistant : bouchons, routes barrées et voies fermées, travaux, accidents, véhicules en panne et météo sur la route - et, pour un trajet quotidien, le temps qu'il prend en ce moment. Ils peuvent figurer sur votre tableau de bord, alimenter les notifications que vous utilisez déjà, et répondre à la question « qu'y a-t-il dehors en ce moment » sans que vous ayez à chercher.

Vous configurez un secteur ou un itinéraire. Un secteur est un point central et un rayon. Un itinéraire est calculé par TomTom à partir d'un départ et d'une destination - à nouveau à chaque interrogation, avec le trafic du moment. Ce que TomTom y signale arrive sous forme d'entités `geo_location`. Elles fonctionnent nativement sur la [carte géographique](https://www.home-assistant.io/dashboards/map/) de Home Assistant, chacune avec sa distance, sa route, le tronçon qu'elle couvre et ce dont il s'agit réellement.

Tout vient des propres API de TomTom, avec une seule clé gratuite : Traffic Incident Details pour les signalements d'un secteur, la Routing API pour un itinéraire en direct et les signalements qui s'y trouvent, la Search API pour les adresses avec lesquelles un itinéraire est configuré, et les tuiles Traffic Flow que la carte superpose à son plan.

![La carte TomTom dans ses trois formats sur un itinéraire de Marietta au centre d'Atlanta : portrait et paysage avec le temps de trajet, le retard dû au trafic, le flux de trafic sur la carte géographique et le long de l'itinéraire, l'accident et les bouchons en chemin, la barre des types et le bouton Google Maps, et le format minimal d'une ligne](../../../assets/docs/tomtom-card-overview.png)

Raisons typiques de l'utiliser :

- **Être prévenu dès que quelque chose de nouveau apparaît.** Une notification push, une annonce vocale, ou ce que vous utilisez déjà. Le [blueprint](blueprint/) fourni met cela en place sans YAML.
- **Demander ce qu'il y a dehors avant de partir.** Un seul message qui liste tout ce qui est actuellement signalé - à une heure fixe, quand vous quittez la maison, ou à la demande.
- **Savoir combien de temps prend le trajet en ce moment.** Un itinéraire du départ à la destination est calculé à chaque interrogation avec le trafic du moment : le chemin le plus rapide en ce moment, les minutes qu'il prend et combien d'entre elles sont du retard, en capteurs et sur la carte - ainsi que les signalements sur exactement ce chemin. Voir [Itinéraire](route/).
- **Le mettre sur un tableau de bord.** La [carte TomTom](card/) est fournie avec l'intégration : les signalements de l'entrée en liste, les plus proches d'abord, avec un plan au-dessus, le tronçon de route que couvre chaque signalement tracé sous son symbole, et le temps de trajet en grand sous le titre. Rien à télécharger et aucune ressource à enregistrer.
- **Voir comment le trafic s'écoule.** Le plan de la carte superpose le flux de trafic de TomTom aux routes, récupéré pour la vue à l'écran pendant que vous regardez - un trajet surveillé montre ainsi le bouchon qui se forme avant qu'il ne soit signalé. Voir [Flux de trafic](card-traffic/).
- **Le voir sur une carte géographique**, avec un symbole par type de signalement, sur une source de carte par entrée.
- **Surveiller un trajet plutôt qu'un cercle.** Laissez TomTom calculer l'itinéraire, et la recherche le suit.
- **Afficher un signalement en une ligne.** Chaque entité porte un `summary` tout prêt, si bien qu'une carte ou une notification utilise un champ au lieu de six.

TomTom classe chaque signalement sous l'un de treize types : un bouchon, une voie fermée, une route barrée, des travaux, un accident, un véhicule en panne, des conditions dangereuses, du brouillard, de la pluie, du verglas, du vent, une inondation - et ce qu'il ne peut pas nommer. Chacun est un interrupteur de l'entrée : une entrée peut donc ne signaler que les fermetures et les accidents tandis qu'une autre prend tout ; voir [Types de signalement](kinds/).

Une chose encore n'existe que sur la carte, et pas dans une entité : le [flux de trafic](card-traffic/), les routes colorées selon la façon dont le trafic y avance, récupéré pour la partie du plan à l'écran seulement pendant que quelqu'un le regarde.

## Démarrage rapide

1. **Installez** via le [Marketplace (HACS)](installation/#marketplace-hacs) ou [manuellement](installation/#manuellement).
2. Procurez-vous une clé API TomTom gratuite - la configuration de la première entrée vous dit comment, et cela prend une minute : inscrivez-vous sur [developer.tomtom.com](https://developer.tomtom.com/), et la clé vous attend dans le tableau de bord. Aucun moyen de paiement.
3. Allez dans **Paramètres → Appareils et services → Ajouter une intégration** et recherchez « TomTom ». Collez la clé, réglez les valeurs par défaut avec lesquelles chaque nouvel itinéraire commence - ou laissez-les telles quelles - puis terminez, ou passez directement à votre première entrée : nommez-la et choisissez un mode de recherche ([Ajouter un secteur, un traqueur ou un itinéraire](setup/)).
4. Choisissez ce qu'il faut signaler : les treize [types de signalement](kinds/). Tous activés par défaut.
5. Mettez-le sur un tableau de bord. **Ajouter une carte → TomTom** vous donne la [carte fournie avec l'intégration](card/). Ou placez la source `tomtom_<entry>` de l'entrée dans la [carte « Carte »](map-card/).
6. Vous préférez être prévenu plutôt que de chercher ? Créez une automatisation à partir du [blueprint Alertes de signalement (Report Alerts)](blueprint/), installé avec l'intégration. Sans YAML.

N'ajoutez l'intégration elle-même qu'une seule fois. Chaque entrée supplémentaire s'ajoute avec le bouton **Ajouter une entrée** de la tuile « TomTom » - une par secteur ou itinéraire, chacune avec ses propres entités. La clé est demandée une fois et sert à toutes.

C'est toute la configuration. Les autres pages présentent les différentes options plus en détail.
