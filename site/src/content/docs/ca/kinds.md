---
title: "Tipus d'incidència"
description: "Els tretze tipus sota els quals TomTom registra una incidència, i els vuit que hi afegeixen les altres fonts."
---

TomTom registra cada incidència sota una categoria. Les tretze que té, i la clau que correspon a cadascuna:

| Clau | Nom |
|---|---|
| `jam` | Embús |
| `lane_closed` | Carril tallat |
| `road_closed` | Carretera tallada |
| `road_works` | Obres |
| `accident` | Accident |
| `broken_down_vehicle` | Vehicle avariat |
| `dangerous_conditions` | Condicions perilloses |
| `fog` | Boira |
| `rain` | Pluja |
| `ice` | Gel |
| `wind` | Vent |
| `flooding` | Inundació |
| `unknown` | Desconegut |

La clau és el que porta l'atribut `type`, i el que fan servir com a filtre el blueprint i els esdeveniments. A més de la categoria, cada incidència porta el text propi de TomTom - `description`, «Carril tallat; Carril esquerre tallat; Obres» - que sovint diu més que la categoria.

Totes les de TomTom surten de les mateixes peticions: marcar menys tipus no estalvia res, només els deixa fora. Els vuit tipus de radar, control i avís de la policia venen de les altres fonts - tots vuit de blitzer.de, quatre d'ells de Lufop - i queden buits fins que s'activa una font; vegeu [Fonts de dades](../data-sources/).

| Clau | Nom |
|---|---|
| `camera_fixed` | Radar fix - només de [blitzer.de i Lufop](../data-sources/), com a secció pròpia sota la llista amb un interruptor per font |
| `camera_mobile` | Radar mòbil - només de [blitzer.de i Lufop](../data-sources/), com a secció pròpia sota la llista amb un interruptor per font |
| `camera_trailer` | Radar en remolc - només de [blitzer.de](../data-sources/) |
| `camera_redlight` | Radar de semàfor - només de [blitzer.de i Lufop](../data-sources/), com a secció pròpia sota la llista amb un interruptor per font |
| `camera_section` | Radar de tram - només de [blitzer.de i Lufop](../data-sources/), com a secció pròpia sota la llista amb un interruptor per font |
| `check_distance` | Control de distància - només de [blitzer.de](../data-sources/) |
| `check_police` | Control policial - només de [blitzer.de](../data-sources/) |
| `police_report` | Avís de la policia - el comunicat d'un centre de control de trànsit, només de [blitzer.de](../data-sources/) |
