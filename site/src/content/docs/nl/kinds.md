---
title: "Soorten melding"
description: "De dertien soorten waarbij TomTom een melding indeelt, en de acht die de extra bronnen toevoegen."
---

TomTom deelt elke melding in bij één categorie. De dertien die er zijn, en de sleutel van elk:

| Sleutel | Naam |
|---|---|
| `jam` | File |
| `lane_closed` | Rijstrook afgesloten |
| `road_closed` | Weg afgesloten |
| `road_works` | Wegwerkzaamheden |
| `accident` | Ongeval |
| `broken_down_vehicle` | Pechgeval |
| `dangerous_conditions` | Gevaarlijke omstandigheden |
| `fog` | Mist |
| `rain` | Regen |
| `ice` | Gladheid |
| `wind` | Wind |
| `flooding` | Wateroverlast |
| `unknown` | Onbekend |

De sleutel is wat het attribuut `type` bevat, en waarop de blueprint en de gebeurtenissen filteren. Naast de categorie draagt elke melding TomToms eigen bewoording ervan - `description`, bijvoorbeeld "Lane closed; Left lane closed; Roadworks" - en die zegt vaak meer dan de categorie.

Alle soorten van TomTom komen uit dezelfde aanvragen: minder soorten aanvinken bespaart niets, het laat ze alleen weg. De acht soorten flitsers, controles en politieberichten komen van de extra bronnen - alle acht van blitzer.de, vier ervan van Lufop - en blijven leeg tot een bron is ingeschakeld; zie [Gegevensbronnen](../data-sources/).

| Sleutel | Naam |
|---|---|
| `camera_fixed` | Vaste flitser - alleen van [blitzer.de en Lufop](../data-sources/), als eigen sectie onder de lijst met een schakelaar per bron |
| `camera_mobile` | Mobiele flitser - alleen van [blitzer.de en Lufop](../data-sources/), als eigen sectie onder de lijst met een schakelaar per bron |
| `camera_trailer` | Flitsaanhanger - alleen van [blitzer.de](../data-sources/) |
| `camera_redlight` | Roodlichtcamera - alleen van [blitzer.de en Lufop](../data-sources/), als eigen sectie onder de lijst met een schakelaar per bron |
| `camera_section` | Trajectcontrole - alleen van [blitzer.de en Lufop](../data-sources/), als eigen sectie onder de lijst met een schakelaar per bron |
| `check_distance` | Afstandscontrole - alleen van [blitzer.de](../data-sources/) |
| `check_police` | Politiecontrole - alleen van [blitzer.de](../data-sources/) |
| `police_report` | Politiebericht - het bericht van een verkeerscentrale, alleen van [blitzer.de](../data-sources/) |
