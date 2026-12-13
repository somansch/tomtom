---
title: "La carte TomTom"
description: "La carte fournie avec l'intégration : l'ajouter, ses trois formats, et ce qu'elle sait faire."
---

La carte propre à l'intégration. Une liste qui répond à la question « qu'y a-t-il sur mon chemin en ce moment », par entrée : chaque signalement que TomTom a pour elle, les plus proches d'abord, avec au-dessus une carte géographique qui peut refléter la liste ou la piloter - et, pour un itinéraire en direct, le temps que prend le trajet en ce moment.

Elle est fournie avec l'intégration. Il n'y a rien à télécharger, rien à copier dans `www` et rien à enregistrer comme ressource de tableau de bord : la carte est là, sous **TomTom** dans le sélecteur de cartes. La ressource qui apparaît sous **Paramètres → Tableaux de bord → Ressources** est celle de l'intégration.

Tout ce qu'elle dessine se trouve déjà dans l'état du frontend : les signalements sont des entités `geo_location`, les noms des entrées et leur mode de recherche viennent du registre des appareils, le moment de la « dernière actualisation » et le temps de trajet du capteur **Signalements** de l'entrée, et ce qui compte encore comme nouveau de la fenêtre propre à l'entrée. Les distances s'affichent en km ou en miles, selon [TomTom Paramètres](../setup/#tomtom-paramètres) ou selon le système d'unités de votre Home Assistant, et les nombres, les heures et les dates s'écrivent comme le dit votre profil - son format de nombre, d'heure et de date, et son fuseau horaire.

Vous pouvez essayer la carte, avec son éditeur, sur la [page d'accueil](../../#playground) de ce site.

## L'ajouter

- **Ajouter une carte → TomTom.** Si aucune entrée n'est choisie, la carte propose toutes les entrées configurées dans sa propre liste déroulante.
- **L'onglet « Par entité » du sélecteur de cartes.** Choisissez n'importe quel signalement, compte ou fenêtre, et la carte est proposée pour lui, déjà fixée sur l'entrée à laquelle appartient cette entité.

## Formats

`layout`, le premier réglage de l'éditeur. L'image montre les trois, sur un itinéraire à Atlanta :

![La carte TomTom dans ses trois formats sur un itinéraire de Marietta au centre d'Atlanta : portrait et paysage avec le temps de trajet, le retard dû au trafic, le flux de trafic sur la carte géographique et le long de l'itinéraire, l'accident et les bouchons en chemin, la barre des types et le bouton Google Maps, et le format minimal d'une ligne](../../../assets/docs/tomtom-card-overview.png)

| Valeur | Ce que c'est |
|---|---|
| `portrait` | La carte géographique en haut, la liste en bas. Par défaut. |
| `landscape` | Carte géographique et liste côte à côte. |
| `minimal` | Une ligne avec jusqu'à quatre parties - tout ce que signale l'entrée, ce qui en est encore nouveau, ce que coûtent les bouchons qui s'y trouvent, et sur un itinéraire en direct le temps qu'il prend en ce moment, coloré selon son retard - chacune ouvrant le pop-up sur ce qu'elle a compté. |

## Ce qu'elle sait faire

- **Choisir l'entrée sur la carte**, ou la fixer sur une seule.
- **Montrer le temps que prend un itinéraire en direct en ce moment.** Le temps de trajet figure en grand sous le titre, et la ligne en dessous dit quelle part est due au trafic, en vert, jaune ou rouge selon des seuils de votre choix.
- **Une carte géographique qui répond à la liste.** Cliquer sur une entrée peut centrer la carte géographique sur ce signalement.
- **Dessiner un itinéraire sur la carte géographique**, sous les signalements, cadré dans la vue quand la carte le dessine pour la première fois ; sur une entrée d'itinéraire, chaque distance est le chemin le long de l'itinéraire depuis son départ, la liste se lit donc dans l'ordre du trajet.
- **Dessiner le tronçon de route que couvre chaque signalement**, comme une bande sous son symbole dans la couleur de son type : rouge foncé pour une route barrée, avec une rayure blanche au milieu ; orange pour des travaux et une voie fermée ; rouge pour un bouchon ; ambre pour tout le reste. Le symbole sur la carte géographique et celui au début de la ligne du signalement portent aussi cette couleur, la liste se lit donc comme la carte géographique.
- **Votre propre symbole et votre propre couleur par type de signalement**, sous **Mise en page → Général → Types de signalement** - sur le marqueur de la carte géographique, la bande le long de la route, la liste et la barre. Vide garde le symbole de l'intégration et les couleurs ci-dessus.
- **Une barre des types sur la carte géographique**, entre elle et la liste, un symbole par type qu'elle contient avec leur nombre ; un clic masque ce type sur la carte géographique et dans la liste, un second le ramène - mémorisé dans ce navigateur pour cette carte.
- **Un clic sur un signalement ouvre sa page.** **Un clic sur la carte ouvre le signalement**, dans les réglages de la carte géographique, fait qu'un clic sur un symbole ouvre un signalement de blitzer.de sur la carte de blitzer.de et un signalement de TomTom dans le planificateur d'itinéraire de TomTom, zoomé sur son tronçon. Lufop n'a pas de page pour un radar.
- **Garder la carte géographique quand rien n'est signalé**, cadrée sur le cercle dans lequel l'entrée cherche ou sur son itinéraire.
- **Un thème propre à la carte géographique.** **Thème de la carte** sous **Mise en page → Carte géographique** la dessine claire ou sombre quel que soit le thème du tableau de bord - une carte géographique claire sur un tableau de bord sombre, par exemple ; **Automatique** suit le thème de Home Assistant.
- **Ouvrir l'entrée dans Google Maps.** **Afficher le bouton Google Maps** sous **Paramètres → Général** place le repère de Google en haut à droite de la carte géographique, et de celle du pop-up du format minimal. Un clic ouvre un itinéraire avec son départ, ses étapes et sa destination dans le planificateur d'itinéraire de Google, et un secteur ou un traqueur à son centre, dans un nouvel onglet. Désactivé par défaut.
- **Afficher le flux de trafic.** La coloration des routes propre à TomTom, superposée à la carte géographique tant que la carte est visible. Voir [Flux de trafic](../card-traffic/).
- **La liste suit la carte géographique.** La carte géographique affiche chaque signalement de l'entrée ; la liste, ceux qui se trouvent dans la partie visible - déplacez-la ou zoomez, et la liste suit. **La liste suit la carte géographique** sous **Contenu** le désactive, et la liste les affiche tous. Le symbole de chaque signalement se trouve sur son point, et la bulle d'un groupe aussi - pas sur une pointe en dessous : l'emplacement d'un signalement se lit donc sur la carte géographique.
- **Planifier un itinéraire sur la carte**, avec départ, étapes et destination, et l'enregistrer comme entrée. Voir [Planifier un itinéraire](../card-planner/).
- **Trier par distance, les plus récents ou les plus anciens d'abord.** **Mesurer la distance depuis le centre de l'entrée, depuis la carte géographique, ou depuis une personne ou une zone.**
- **Marquer ce qui est nouveau**, selon la fenêtre propre à l'entrée, avec un badge qui réduit la carte aux nouveaux signalements.
- **Dire ce que coûtent les bouchons** : un badge rouge à côté du badge NOUVEAU additionne le retard de chaque signalement qui en porte un, et réduit la carte à ces signalements quand on clique dessus.
- **Replier une longue liste**, **actualiser à la demande** avec un bouton qui dit aussi combien de temps s'est écoulé depuis la dernière récupération de l'entrée, et **une action au toucher dans le format minimal**.
- **Dire quand quelque chose manque.** Une ligne au-dessus de la liste, et au-dessus de celle du pop-up, tant que la dernière actualisation de l'entrée a échoué et que ce qui est affiché date d'avant, tant qu'un secteur ou un traqueur se passe des signalements de TomTom parce qu'il ne reste plus de requêtes Incident Details, et tant que les nouveaux signalements d'un itinéraire arrivent sans leurs détails.

![Le bouton Google Maps en haut à droite de la carte géographique d'un itinéraire d'Elizabeth à Paterson, New Jersey, en passant par Newark et Clifton, avec son infobulle Ouvrir dans Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
