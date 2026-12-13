---
title: "Itinéraire"
description: "Un itinéraire recalculé par TomTom à chaque interrogation, avec le trafic du moment : ses champs, ses capteurs et ce qu'il coûte."
---

Un itinéraire que TomTom calcule à partir d'un départ, d'une destination et de points de passage facultatifs - et recalcule à chaque interrogation, avec le trafic du moment : le chemin le plus rapide en ce moment, le temps qu'il prend, la part de retard, et les signalements sur exactement ce chemin. Chaque extrémité est une zone, un point sur la carte ou une adresse ; une adresse est recherchée par le géocodeur de TomTom et vous est montrée avant d'être retenue.

## Les champs

| Champ | Description |
|---|---|
| **Créer aussi le retour** | Une seconde entrée, de la destination au départ, calculée dans ce sens - sur autoroute, le retour est l'autre chaussée, et un bouchon sur l'une n'en est pas un sur l'autre. **Nom du retour** la nomme ; « Maison » et « Travail », par exemple. Proposé seulement pendant la configuration d'un itinéraire. |
| **Jours où l'itinéraire est tenu à jour**, **De**, **À** | Quand l'itinéraire est interrogé. En dehors de ces heures, rien n'est récupéré - ni l'itinéraire ni les signalements - tant que l'action `tomtom.refresh` ne le demande pas. Tous les jours et la même heure aux deux bouts signifient toujours ; une plage qui dépasse minuit se poursuit le lendemain. Le retour a ses propres heures dans le même formulaire, puisqu'il est parcouru à un autre moment de la journée. |
| **Récupérer les détails des signalements** | Si Incident Details est interrogé pour le reste d'un nouveau signalement : le tronçon entier, son début et sa fin, les numéros de route, la formulation de TomTom et ses horaires - une requête pour cinq nouveaux signalements. Activé par défaut. Désactivé, l'itinéraire ne coûte aucune requête Incident Details, et ses signalements montrent ce que l'itinéraire nomme lui-même : type, lieu et retard. |
| **Minutes entre les demandes de détails** | La fréquence à laquelle les détails sont demandés, indépendamment de celle à laquelle l'itinéraire est interrogé. Vide - par défaut - signifie à chaque interrogation. Avec 30, un nouveau signalement apparaît tout de suite tel que l'itinéraire le nomme et ses détails suivent dans la demi-heure : plusieurs signalements par requête, et aucune pour un bouchon qui a disparu entre-temps. |

L'itinéraire lui-même est réduit à quelques centaines de points et enregistré avec l'entrée, puis remplacé par l'itinéraire du moment à chaque interrogation. Quand le chemin le plus rapide devient un autre, l'entrée déclenche un événement `tomtom_route_changed`.

## Ce qu'un itinéraire ajoute

Un itinéraire en direct apporte plus que ses signalements :

- Trois capteurs de plus : **Temps de trajet**, **Retard dû au trafic** et **Longueur de l'itinéraire**, en minutes et en kilomètres, avec comme attributs le temps sans trafic, le temps typique à cette heure et le moment du calcul.
- Le **retard** est le temps de trajet moins le temps sur une route libre - quoi qu'il y ait sur la route. Le `trafficDelayInSeconds` de TomTom ne compte que les bouchons, et des travaux franchis au pas coûtent des minutes qu'il ne compte pas.
- Sur la [carte](../card/) : le temps de trajet en grand sous le titre, la ligne en dessous qui dit quelle part est due au trafic en vert, jaune ou rouge, et les tronçons de l'itinéraire que le trafic ralentit, colorés le long de la ligne.
- Les signalements eux-mêmes viennent avec chaque itinéraire, sans requête supplémentaire : la Routing API nomme ce que l'itinéraire traverse - un bouchon, des travaux, une fermeture, un accident - comme des sections de celui-ci, chacune avec l'identifiant de TomTom. Pour les nouveaux, Incident Details est interrogé pour le reste - la formulation de TomTom, la route, le début et la fin du tronçon, depuis quand et jusqu'à quand - cinq signalements par requête, et la réponse est conservée : un bouchon qui dure une heure est donc recherché une seule fois et non à chaque interrogation. Tant que son tour n'est pas venu, un signalement montre ce que dit la section. Seuls les signalements que l'entrée affiche sont recherchés - un type désactivé, un bouchon sous **Embouteillage à partir de ce retard** ou un signalement en liste noire ne coûtent rien - et **Récupérer les détails des signalements** désactive ces demandes ou les espace.

## Recommandé pour un trajet domicile-travail

Un itinéraire pour l'aller et un pour le retour, chacun avec ses propres heures - de 06:00 à 09:00 en semaine pour aller au travail, de 15:00 à 19:00 pour rentrer - interrogés toutes les 15 minutes. Dans ces heures, chaque interrogation est une requête Routing, plus une requête Incident Details pour cinq nouveaux signalements ; en dehors, aucune.
