---
title: "Typer av rapport"
description: "De tretton typer TomTom för en rapport under, och de åtta som de ytterligare källorna lägger till."
---

TomTom för varje rapport under en kategori. De tretton den har, och nyckeln var och en går under:

| Nyckel | Namn |
|---|---|
| `jam` | Kö |
| `lane_closed` | Körfält avstängt |
| `road_closed` | Väg avstängd |
| `road_works` | Vägarbete |
| `accident` | Olycka |
| `broken_down_vehicle` | Stillastående fordon |
| `dangerous_conditions` | Farliga förhållanden |
| `fog` | Dimma |
| `rain` | Regn |
| `ice` | Halka |
| `wind` | Vind |
| `flooding` | Översvämning |
| `unknown` | Okänt |

Nyckeln är det som attributet `type` innehåller, och det som blueprinten och händelserna filtrerar på. Utöver kategorin har varje rapport TomToms egen formulering av den - `description`, ”Lane closed; Left lane closed; Roadworks” - som ofta säger mer än kategorin.

Alla TomToms typer kommer ur samma förfrågningar: att kryssa för färre typer sparar inget, det utelämnar dem bara. De åtta typerna av kamera, kontroll och polismeddelande kommer från de ytterligare källorna - alla åtta från blitzer.de, fyra av dem från Lufop - och förblir tomma tills en källa slås på; se [Datakällor](../data-sources/).

| Nyckel | Namn |
|---|---|
| `camera_fixed` | Fast fartkamera - bara från [blitzer.de och Lufop](../data-sources/), som ett eget avsnitt under listan med en omkopplare per källa |
| `camera_mobile` | Mobil fartkamera - bara från [blitzer.de och Lufop](../data-sources/), som ett eget avsnitt under listan med en omkopplare per källa |
| `camera_trailer` | Fartkamera på släp - bara från [blitzer.de](../data-sources/) |
| `camera_redlight` | Rödljuskamera - bara från [blitzer.de och Lufop](../data-sources/), som ett eget avsnitt under listan med en omkopplare per källa |
| `camera_section` | Sträckmätning - bara från [blitzer.de och Lufop](../data-sources/), som ett eget avsnitt under listan med en omkopplare per källa |
| `check_distance` | Avståndskontroll - bara från [blitzer.de](../data-sources/) |
| `check_police` | Poliskontroll - bara från [blitzer.de](../data-sources/) |
| `police_report` | Polismeddelande - ett meddelande från en trafikledningscentral, bara från [blitzer.de](../data-sources/) |
