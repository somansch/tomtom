---
title: "Configuration"
description: "Ajouter l'intégration, sa première entrée, les trois modes de recherche et l'entrée TomTom Paramètres."
---

Allez dans **Paramètres → Appareils et services**. Utilisez **Ajouter une intégration** en bas à droite et recherchez « TomTom ». La première fois, c'est la configuration elle-même : la [clé API](../api-key/), puis les [valeurs par défaut des nouveaux itinéraires](#tomtom-paramètres) - les jours et les heures, le retour, les types de signalement et les paramètres facultatifs avec lesquels chaque itinéraire commence, tous modifiables plus tard sous **TomTom Paramètres → Configurer** - et enfin le choix : **Terminer la configuration**, ou **Ajouter maintenant le premier secteur, traqueur ou itinéraire**.

L'intégration n'est ajoutée qu'une seule fois. Pour surveiller des lieux - par exemple à la fois « Maison » et « Trajet domicile-travail » - ouvrez la tuile « TomTom » et utilisez son bouton **Ajouter une entrée**. Une entrée par secteur ou itinéraire, chacune avec ses propres entités.

## Les modes de recherche

Après avoir nommé l'entrée, choisissez un mode de recherche :

- **Secteur (rayon)** - le mode classique : un point central et un cercle - voir [Secteur et traqueur d'appareil](../area/).
- **Traqueur d'appareil (rayon)** - le même cercle, autour d'un traqueur au lieu d'un point fixe - voir [Traqueur d'appareil](../area/#traqueur-dappareil-rayon).
- **Itinéraire (départ/destination, en direct avec le trafic)** - l'itinéraire que TomTom calcule à partir d'un départ, d'une destination et de points de passage facultatifs, à nouveau à chaque interrogation - voir [Itinéraire](../route/).

La clé a été donnée pendant la configuration, aucune entrée ne la demande donc ; **Configurer** sur l'entrée **TomTom Paramètres** la remplace.

## Modifier une entrée

Chaque champ peut être modifié plus tard. Ouvrez **Paramètres → Appareils et services**, trouvez l'entrée et cliquez sur **Configurer**. La clé se change à un seul endroit pour toutes les entrées : **Configurer** sur l'entrée **TomTom Paramètres** que l'intégration crée pour elle-même.

## TomTom Paramètres

**⚙ TomTom Paramètres** est une entrée que la configuration crée d'elle-même, avant tout secteur ou itinéraire. Son **Configurer** propose cinq choses :

- **La clé API**, pour toutes les entrées - voir [La clé API](../api-key/).
- **Valeurs par défaut des nouveaux itinéraires** - les jours et les heures où un itinéraire est tenu à jour, si le retour est créé avec lui, les types de signalement et les paramètres facultatifs avec lesquels chaque nouvel itinéraire commence, et l'entité dont part un itinéraire planifié sur la carte.
- **Alerte de quota** - voir [Quota](../quota/).
- **Sources de données** - voir [Sources de données](../data-sources/).
- **Unité de distance** - kilomètres ou miles pour toutes les entrées à la fois, quelle que soit l'unité du reste de Home Assistant : les distances des signalements, leur `summary`, les événements et tout ce qui figure sur la carte. **Unité de Home Assistant** est la valeur par défaut. Le capteur **Longueur de l'itinéraire** a sa propre unité, à changer dans les paramètres de l'entité.

![Configurer sur l'entrée TomTom Paramètres : changer la clé API, les valeurs par défaut des nouveaux itinéraires, l'alerte de quota et les sources de données](../../../assets/docs/tomtom-config.png)
