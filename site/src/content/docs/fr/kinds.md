---
title: "Types de signalement"
description: "Les treize types sous lesquels TomTom classe un signalement, et les huit qu'ajoutent les autres sources."
---

TomTom classe chaque signalement sous une catégorie. Les treize qu'il a, et la clé de chacune :

| Clé | Nom |
|---|---|
| `jam` | Bouchon |
| `lane_closed` | Voie fermée |
| `road_closed` | Route barrée |
| `road_works` | Travaux |
| `accident` | Accident |
| `broken_down_vehicle` | Véhicule en panne |
| `dangerous_conditions` | Conditions dangereuses |
| `fog` | Brouillard |
| `rain` | Pluie |
| `ice` | Verglas |
| `wind` | Vent |
| `flooding` | Inondation |
| `unknown` | Inconnu |

La clé est ce que porte l'attribut `type`, et ce sur quoi filtrent le blueprint et les événements. En plus de la catégorie, chaque signalement porte la formulation propre à TomTom - `description`, « Voie fermée ; Voie de gauche fermée ; Travaux » - qui en dit souvent plus que la catégorie.

Tous ceux de TomTom viennent des mêmes requêtes : cocher moins de types n'économise rien, cela les laisse seulement de côté. Les huit types de radar, de contrôle et de message de la police viennent des autres sources - les huit de blitzer.de, quatre d'entre eux de Lufop - et restent vides tant qu'aucune source n'est activée ; voir [Sources de données](../data-sources/).

| Clé | Nom |
|---|---|
| `camera_fixed` | Radar fixe - de [blitzer.de et Lufop](../data-sources/) seulement, dans une section à part sous la liste avec un interrupteur par source |
| `camera_mobile` | Radar mobile - de [blitzer.de et Lufop](../data-sources/) seulement, dans une section à part sous la liste avec un interrupteur par source |
| `camera_trailer` | Remorque radar - de [blitzer.de](../data-sources/) seulement |
| `camera_redlight` | Radar feu rouge - de [blitzer.de et Lufop](../data-sources/) seulement, dans une section à part sous la liste avec un interrupteur par source |
| `camera_section` | Radar tronçon - de [blitzer.de et Lufop](../data-sources/) seulement, dans une section à part sous la liste avec un interrupteur par source |
| `check_distance` | Contrôle de distance - de [blitzer.de](../data-sources/) seulement |
| `check_police` | Contrôle de police - de [blitzer.de](../data-sources/) seulement |
| `police_report` | Message de la police - le bulletin d'un centre de gestion du trafic, de [blitzer.de](../data-sources/) seulement |
