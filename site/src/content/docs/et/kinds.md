---
title: "Teateliigid"
description: "Kolmteist liiki, mille alla TomTom teate paigutab, ja kaheksa, mille lisavad teised allikad."
---

TomTom paigutab iga teate ühe kategooria alla. Tema kolmteist liiki ja võti, mille all igaüks käib:

| Võti | Nimi |
|---|---|
| `jam` | Ummik |
| `lane_closed` | Sõidurada suletud |
| `road_closed` | Tee suletud |
| `road_works` | Teetööd |
| `accident` | Liiklusõnnetus |
| `broken_down_vehicle` | Rikkis sõiduk |
| `dangerous_conditions` | Ohtlikud olud |
| `fog` | Udu |
| `rain` | Vihm |
| `ice` | Libedus |
| `wind` | Tuul |
| `flooding` | Üleujutus |
| `unknown` | Teadmata |

Võti on see, mida kannab atribuut `type` ja mille järgi filtreerivad kavand ja sündmused. Lisaks kategooriale on igal teatel TomTomi enda sõnastus – `description`, „Sõidurada suletud; Vasak sõidurada suletud; Teetööd“ –, mis ütleb sageli rohkem kui kategooria.

Kõik TomTomi liigid tulevad samadest päringutest: vähemate liikide märkimine ei säästa midagi, see jätab need lihtsalt välja. Kaheksa kaamera, kontrolli ja politsei teate liiki tulevad teistest allikatest – kõik kaheksa blitzer.de-st, neli neist Lufopist – ja jäävad tühjaks, kuni mõni allikas sisse lülitatakse; vaata [Andmeallikad](../data-sources/).

| Võti | Nimi |
|---|---|
| `camera_fixed` | Statsionaarne kiiruskaamera – ainult allikatest [blitzer.de ja Lufop](../data-sources/), omaette jaotisena loendi all, iga allika jaoks oma lülitiga |
| `camera_mobile` | Mobiilne kiiruskaamera – ainult allikatest [blitzer.de ja Lufop](../data-sources/), omaette jaotisena loendi all, iga allika jaoks oma lülitiga |
| `camera_trailer` | Kiiruskaamera haagisel – ainult allikast [blitzer.de](../data-sources/) |
| `camera_redlight` | Punase tule kaamera – ainult allikatest [blitzer.de ja Lufop](../data-sources/), omaette jaotisena loendi all, iga allika jaoks oma lülitiga |
| `camera_section` | Keskmise kiiruse mõõtmine – ainult allikatest [blitzer.de ja Lufop](../data-sources/), omaette jaotisena loendi all, iga allika jaoks oma lülitiga |
| `check_distance` | Pikivahe kontroll – ainult allikast [blitzer.de](../data-sources/) |
| `check_police` | Politseikontroll – ainult allikast [blitzer.de](../data-sources/) |
| `police_report` | Politsei teade – liiklusjuhtimiskeskuse teadaanne, ainult allikast [blitzer.de](../data-sources/) |
