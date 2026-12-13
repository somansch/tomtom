---
title: "Druhy hlášení"
description: "Třináct druhů, pod kterými TomTom vede hlášení, a osm, které přidávají další zdroje."
---

TomTom vede každé hlášení pod jednou kategorií. Třináct, které má, a klíč, pod kterým každá vystupuje:

| Klíč | Název |
|---|---|
| `jam` | Dopravní zácpa |
| `lane_closed` | Uzavřený pruh |
| `road_closed` | Uzavřená silnice |
| `road_works` | Práce na silnici |
| `accident` | Nehoda |
| `broken_down_vehicle` | Porouchané vozidlo |
| `dangerous_conditions` | Nebezpečné podmínky |
| `fog` | Mlha |
| `rain` | Déšť |
| `ice` | Náledí |
| `wind` | Vítr |
| `flooding` | Záplavy |
| `unknown` | Neznámé |

Klíč je to, co nese atribut `type` a podle čeho filtruje šablona a události. Vedle kategorie nese každé hlášení vlastní znění od TomTomu – `description`, „Lane closed; Left lane closed; Roadworks“ – které často říká víc než kategorie.

Všechny druhy od TomTomu pocházejí ze stejných požadavků: zaškrtnout jich méně nic neušetří, jen se vynechají. Osm druhů radarů, kontrol a policejních hlášení pochází z dalších zdrojů – všech osm z blitzer.de, čtyři z nich z Lufopu – a zůstávají prázdné, dokud není některý zdroj zapnutý; viz [Zdroje dat](../data-sources/).

| Klíč | Název |
|---|---|
| `camera_fixed` | Pevný radar – jen z [blitzer.de a Lufopu](../data-sources/), jako samostatný oddíl pod seznamem s přepínačem pro každý zdroj |
| `camera_mobile` | Mobilní radar – jen z [blitzer.de a Lufopu](../data-sources/), jako samostatný oddíl pod seznamem s přepínačem pro každý zdroj |
| `camera_trailer` | Radar na přívěsu – jen z [blitzer.de](../data-sources/) |
| `camera_redlight` | Kamera na červenou – jen z [blitzer.de a Lufopu](../data-sources/), jako samostatný oddíl pod seznamem s přepínačem pro každý zdroj |
| `camera_section` | Úsekové měření rychlosti – jen z [blitzer.de a Lufopu](../data-sources/), jako samostatný oddíl pod seznamem s přepínačem pro každý zdroj |
| `check_distance` | Kontrola odstupu – jen z [blitzer.de](../data-sources/) |
| `check_police` | Policejní kontrola – jen z [blitzer.de](../data-sources/) |
| `police_report` | Policejní hlášení – zpráva dopravního řídicího centra, jen z [blitzer.de](../data-sources/) |
