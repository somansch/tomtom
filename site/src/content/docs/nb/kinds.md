---
title: "Typer melding"
description: "De tretten typene TomTom fører en melding under, og de åtte som de andre kildene legger til."
---

TomTom fører hver melding under én kategori. De tretten som finnes, og nøkkelen til hver av dem:

| Nøkkel | Navn |
|---|---|
| `jam` | Kø |
| `lane_closed` | Felt stengt |
| `road_closed` | Vei stengt |
| `road_works` | Veiarbeid |
| `accident` | Ulykke |
| `broken_down_vehicle` | Havarert kjøretøy |
| `dangerous_conditions` | Farlige kjøreforhold |
| `fog` | Tåke |
| `rain` | Regn |
| `ice` | Is |
| `wind` | Vind |
| `flooding` | Oversvømmelse |
| `unknown` | Ukjent |

Nøkkelen er det attributtet `type` inneholder, og det blåkopien og hendelsene filtrerer på. Ved siden av kategorien har hver melding TomToms egen ordlyd – `description`, på engelsk for eksempel «Lane closed; Left lane closed; Roadworks» – som ofte sier mer enn kategorien.

Alle TomToms typer kommer fra de samme forespørslene: å krysse av for færre typer sparer ingenting, det utelater dem bare. De åtte typene fotobokser, kontroller og politimeldinger kommer fra de andre kildene – alle åtte fra blitzer.de, fire av dem fra Lufop – og forblir tomme til en kilde slås på; se [Datakilder](../data-sources/).

| Nøkkel | Navn |
|---|---|
| `camera_fixed` | Fast fartskamera – bare fra [blitzer.de og Lufop](../data-sources/), som en egen seksjon under listen med en bryter per kilde |
| `camera_mobile` | Mobilt fartskamera – bare fra [blitzer.de og Lufop](../data-sources/), som en egen seksjon under listen med en bryter per kilde |
| `camera_trailer` | Fartskamera på tilhenger – bare fra [blitzer.de](../data-sources/) |
| `camera_redlight` | Rødlyskamera – bare fra [blitzer.de og Lufop](../data-sources/), som en egen seksjon under listen med en bryter per kilde |
| `camera_section` | Strekningsmåling – bare fra [blitzer.de og Lufop](../data-sources/), som en egen seksjon under listen med en bryter per kilde |
| `check_distance` | Avstandskontroll – bare fra [blitzer.de](../data-sources/) |
| `check_police` | Politikontroll – bare fra [blitzer.de](../data-sources/) |
| `police_report` | Politimelding – en melding fra en trafikksentral, bare fra [blitzer.de](../data-sources/) |
