---
title: "Meldungsarten"
description: "Die dreizehn Arten, unter denen TomTom eine Meldung führt, und die acht, die die weiteren Quellen ergänzen."
---

TomTom führt jede Meldung unter einer Kategorie. Die dreizehn, die es gibt, und der Schlüssel, unter dem jede läuft:

| Schlüssel | Name |
|---|---|
| `jam` | Stau |
| `lane_closed` | Fahrstreifen gesperrt |
| `road_closed` | Straße gesperrt |
| `road_works` | Baustelle |
| `accident` | Unfall |
| `broken_down_vehicle` | Liegengebliebenes Fahrzeug |
| `dangerous_conditions` | Gefährliche Bedingungen |
| `fog` | Nebel |
| `rain` | Regen |
| `ice` | Glätte |
| `wind` | Wind |
| `flooding` | Überflutung |
| `unknown` | Unbekannt |

Der Schlüssel ist das, was das Attribut `type` trägt und wonach der Blueprint und die Ereignisse filtern. Neben der Kategorie trägt jede Meldung TomToms eigenen Wortlaut dazu – `description`, „Lane closed; Left lane closed; Roadworks“ –, und der sagt oft mehr als die Kategorie.

Alle Arten von TomTom kommen aus denselben Anfragen: Weniger Arten anzuhaken spart nichts, es lässt sie nur weg. Die acht Arten von Blitzern, Kontrollen und Polizeimeldungen kommen von den weiteren Quellen – alle acht von blitzer.de, vier davon von Lufop – und bleiben leer, bis eine Quelle eingeschaltet ist; siehe [Datenquellen](../data-sources/).

| Schlüssel | Name |
|---|---|
| `camera_fixed` | Fester Blitzer – nur von [blitzer.de und Lufop](../data-sources/), als eigener Abschnitt unter der Liste mit einem Schalter je Quelle |
| `camera_mobile` | Mobiler Blitzer – nur von [blitzer.de und Lufop](../data-sources/), als eigener Abschnitt unter der Liste mit einem Schalter je Quelle |
| `camera_trailer` | Anhängerblitzer – nur von [blitzer.de](../data-sources/) |
| `camera_redlight` | Ampelblitzer – nur von [blitzer.de und Lufop](../data-sources/), als eigener Abschnitt unter der Liste mit einem Schalter je Quelle |
| `camera_section` | Abschnittskontrolle – nur von [blitzer.de und Lufop](../data-sources/), als eigener Abschnitt unter der Liste mit einem Schalter je Quelle |
| `check_distance` | Abstandskontrolle – nur von [blitzer.de](../data-sources/) |
| `check_police` | Polizeikontrolle – nur von [blitzer.de](../data-sources/) |
| `police_report` | Polizeimeldung – die Durchsage einer Verkehrszentrale, nur von [blitzer.de](../data-sources/) |
