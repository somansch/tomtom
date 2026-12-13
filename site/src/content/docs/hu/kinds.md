---
title: "Jelentésfajták"
description: "A tizenhárom fajta, amelybe a TomTom egy jelentést sorol, és a nyolc, amelyet a további források adnak hozzá."
---

A TomTom minden jelentést egyetlen kategóriába sorol. A tizenhárom kategóriája, és a hozzájuk tartozó kulcs:

| Kulcs | Név |
|---|---|
| `jam` | Forgalmi dugó |
| `lane_closed` | Sávlezárás |
| `road_closed` | Útlezárás |
| `road_works` | Útmunkák |
| `accident` | Baleset |
| `broken_down_vehicle` | Lerobbant jármű |
| `dangerous_conditions` | Veszélyes útviszonyok |
| `fog` | Köd |
| `rain` | Eső |
| `ice` | Jegesedés |
| `wind` | Szél |
| `flooding` | Áradás |
| `unknown` | Ismeretlen |

A kulcs az, amit a `type` attribútum hordoz, és ami szerint a sablon-automatizmus és az események szűrnek. A kategória mellett minden jelentés a TomTom saját szövegezését is tartalmazza - `description`, „Sávlezárás; bal sáv lezárva; útmunkák” -, ami gyakran többet mond a kategóriánál.

A TomTom összes fajtája ugyanazokból a kérésekből jön: kevesebb fajta bejelölése nem takarít meg semmit, csak kihagyja őket. A traffipaxok, ellenőrzések és rendőrségi közlemények nyolc fajtája a további forrásokból származik - mind a nyolc a blitzer.de-től, négy közülük a Lufoptól is -, és üres marad, amíg egy forrás be nincs kapcsolva; lásd: [Adatforrások](../data-sources/).

| Kulcs | Név |
|---|---|
| `camera_fixed` | Fix traffipax - csak a [blitzer.de-től és a Lufoptól](../data-sources/), külön szakaszként a lista alatt, forrásonként egy kapcsolóval |
| `camera_mobile` | Mobil traffipax - csak a [blitzer.de-től és a Lufoptól](../data-sources/), külön szakaszként a lista alatt, forrásonként egy kapcsolóval |
| `camera_trailer` | Utánfutós traffipax - csak a [blitzer.de-től](../data-sources/) |
| `camera_redlight` | Piroslámpa-kamera - csak a [blitzer.de-től és a Lufoptól](../data-sources/), külön szakaszként a lista alatt, forrásonként egy kapcsolóval |
| `camera_section` | Szakaszos sebességmérés - csak a [blitzer.de-től és a Lufoptól](../data-sources/), külön szakaszként a lista alatt, forrásonként egy kapcsolóval |
| `check_distance` | Követési távolság ellenőrzése - csak a [blitzer.de-től](../data-sources/) |
| `check_police` | Rendőri ellenőrzés - csak a [blitzer.de-től](../data-sources/) |
| `police_report` | Rendőrségi közlemény - egy forgalomirányító központ közleménye, csak a [blitzer.de-től](../data-sources/) |
