---
title: "Passer de Blitzer.de ou Lufop Radar à TomTom"
description: "Comment passer de l'intégration Blitzer.de ou Lufop Radar à TomTom : les correspondances et les différences."
---

**Blitzer.de** et **Lufop Radar** ont un successeur : TomTom réunit les radars des deux sources dans une seule intégration et y ajoute tout ce qui se passe d'autre sur la route.

**[Essayez la carte en direct dans votre navigateur](../../#playground)** avant d'installer quoi que ce soit : la vraie carte avec son éditeur visuel, sur les routes d'une ville inventée. Activez et désactivez blitzer.de et Lufop, planifiez un itinéraire, fermez l'autoroute.

![La carte TomTom dans ses trois formats sur un itinéraire de Marietta au centre d'Atlanta : portrait et paysage avec le temps de trajet, le retard dû au trafic, le flux de trafic sur la carte géographique et le long de l'itinéraire, l'accident et les bouchons en chemin, la barre des types et le bouton Google Maps, et le format minimal d'une ligne](../../../assets/docs/tomtom-card-overview.png)

## Ce que vous y gagnez

- **Les radars et le trafic dans une seule liste.** Les radars de blitzer.de et de Lufop à côté des bouchons, fermetures, travaux et accidents de TomTom et de la météo sur la route, dans plus de 70 pays. Un radar signalé par les deux sources n'y figure qu'une fois.
- **Le temps de trajet vers le travail.** Un itinéraire en direct dit combien de temps dure le trajet en ce moment et quelle part en revient au trafic - voir [Itinéraire](../route/).
- **[Planifier un itinéraire sur la carte](../card-planner/)**, voir ses radars et son trafic, puis l'enregistrer comme entrée.
- **Une carte en trois formats**, dont chaque couleur, police et symbole se règle dans l'[éditeur visuel](../card-editor/). Pour Lufop Radar, c'est la première carte dédiée.
- **Le quota gratuit sous les yeux.** L'intégration compte ses requêtes et avertit avant que celles d'un mois ne s'épuisent - voir [Quota](../quota/).
- **30 langues**, dans l'intégration, sur la carte et dans cette documentation.

## Pourquoi maintenant

Les deux anciennes intégrations ne sont plus maintenues, et leurs dépôts seront fermés en 2027. Une version installée continue de fonctionner tant que blitzer.de et Lufop lui répondent, mais plus rien n'y sera corrigé.

Rien n'est repris automatiquement : les entrées, les tableaux de bord et les automatisations sont à recréer. Les deux intégrations peuvent fonctionner côte à côte pendant ce temps.

## En six étapes

1. [Installez TomTom](../installation/) et obtenez une [clé API gratuite](../api-key/). Si vos entrées Blitzer.de utilisent TomTom pour des itinéraires en direct, cette clé fonctionne aussi ici.
2. Activez la source : **TomTom Paramètres → Configurer → Sources de données**, puis **blitzer.de**, **Lufop** ou les deux. Votre clé Lufop y fonctionne aussi. Sans cette étape, vous recevez les signalements de TomTom, mais aucun radar.
3. Recréez vos [secteurs, traqueurs et itinéraires](../setup/).
4. Placez la [carte TomTom](../card/) sur le tableau de bord à la place de l'ancienne.
5. Adaptez vos automatisations à l'aide du tableau ci-dessous, ou créez-en une à partir du [blueprint Report Alerts](../blueprint/).
6. Supprimez les entrées de l'ancienne intégration sous **Paramètres → Appareils et services**, redémarrez Home Assistant et retirez l'ancienne intégration dans le Marketplace (HACS).

Ne laissez pas les deux tourner longtemps : elles interrogent blitzer.de séparément, et blitzer.de a déjà bloqué des adresses qui l'interrogeaient trop souvent.

## Les correspondances

### Blitzer.de

| Blitzer.de | TomTom |
|---|---|
| Événement `blitzer_new_control`, `blitzer_new_hazard` | Événement `tomtom_new_report` ; `type` dit de quoi il s'agit - voir [les types de signalement](../kinds/) |
| Événement `blitzer_route_changed` | Événement `tomtom_route_changed` |
| Actions `blitzer.refresh`, `blitzer.refresh_controls`, `blitzer.refresh_hazards` | Action `tomtom.refresh` |
| Sources de carte `blitzer_<area>_controls`, `blitzer_<area>_hazards` | Source de carte `tomtom_<entry>` |
| Capteur du nombre de contrôles | Capteur **Tous les radars**, et **Nouveaux radars** à côté |
| Capteur du nombre total | Capteur **Signalements**, avec le nombre par type en attributs |
| `type: custom:blitzer-card` | `type: custom:tomtom-card` |

### Lufop Radar

| Lufop Radar | TomTom |
|---|---|
| Événement `lufop_radar_new_radar` | Événement `tomtom_new_report` |
| Action `lufop_radar.refresh` | Action `tomtom.refresh` |
| Source de carte `lufop_radar_<area>` | Source de carte `tomtom_<entry>` |
| `type` : `fixed`, `mobile`, `redlight` | `type` : `camera_fixed`, `camera_mobile`, `camera_redlight`, et `camera_section` pour les radars tronçons |
| Attribut `speed` | Attribut `speed_limit` |

## Les différences

- **Une clé API est nécessaire**, même pour un secteur qui ne surveille que les radars. Elle est gratuite, et aucun moyen de paiement n'est demandé.
- **Les itinéraires sont calculés par TomTom**, à partir d'un départ et d'une destination et avec le trafic du moment. Un couloir le long de points que vous tracez vous-même n'existe pas ici, ni un itinéraire openrouteservice qui ne change jamais. Jusqu'à 20 points de passage maintiennent un itinéraire sur les routes voulues.
- **Les bouchons, travaux, accidents et fermetures viennent de TomTom**, et non de blitzer.de. Des signalements de trafic de blitzer.de, seuls ceux de la police sont repris.
- **Les contrôles de poids et de hauteur ne sont pas repris.** Les radars de tunnel, les contrôles de voie et d'accès, les radars de passage piéton, les interdictions de dépasser et les radars factices n'ont pas d'interrupteur propre : ils viennent avec **Radar fixe**.
- **Un seul intervalle par entrée**, au lieu d'un pour les contrôles et d'un pour les dangers.
- **Un seul pays Lufop pour toutes les entrées**, choisi sous **Sources de données**.
- **Le sens du flash et l'azimut de Lufop** (`flash_direction`, `azimuth`) ne figurent pas parmi les attributs.

Il vous manque quelque chose ? Ouvrez une [issue](https://github.com/somansch/tomtom/issues).
