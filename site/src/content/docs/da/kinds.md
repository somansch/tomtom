---
title: "Typer af melding"
description: "De tretten typer, TomTom fører en melding under, og de otte, de yderligere kilder tilføjer."
---

TomTom fører hver melding under én kategori. De tretten, det har, og den nøgle, hver går under:

| Nøgle | Navn |
|---|---|
| `jam` | Kø |
| `lane_closed` | Vognbane spærret |
| `road_closed` | Vej spærret |
| `road_works` | Vejarbejde |
| `accident` | Uheld |
| `broken_down_vehicle` | Havareret køretøj |
| `dangerous_conditions` | Farlige forhold |
| `fog` | Tåge |
| `rain` | Regn |
| `ice` | Glat føre |
| `wind` | Vind |
| `flooding` | Oversvømmelse |
| `unknown` | Ukendt |

Nøglen er det, attributten `type` bærer, og det, blueprinten og hændelserne filtrerer på. Ud over kategorien bærer hver melding TomToms egen ordlyd om den - `description`, "Vognbane spærret; Venstre vognbane spærret; Vejarbejde" - som ofte siger mere end kategorien.

Alle TomToms kommer ud af de samme anmodninger: at vælge færre typer sparer intet, det udelader dem kun. De otte typer af kameraer, kontroller og politimeldinger kommer fra de yderligere kilder - alle otte fra blitzer.de, fire af dem fra Lufop - og forbliver tomme, indtil en kilde slås til; se [Datakilder](../data-sources/).

| Nøgle | Navn |
|---|---|
| `camera_fixed` | Fast fartkamera - kun fra [blitzer.de og Lufop](../data-sources/), som et eget afsnit under listen med en kontakt pr. kilde |
| `camera_mobile` | Mobilt fartkamera - kun fra [blitzer.de og Lufop](../data-sources/), som et eget afsnit under listen med en kontakt pr. kilde |
| `camera_trailer` | Fartkameraanhænger - kun fra [blitzer.de](../data-sources/) |
| `camera_redlight` | Rødlyskamera - kun fra [blitzer.de og Lufop](../data-sources/), som et eget afsnit under listen med en kontakt pr. kilde |
| `camera_section` | Strækningskontrol - kun fra [blitzer.de og Lufop](../data-sources/), som et eget afsnit under listen med en kontakt pr. kilde |
| `check_distance` | Afstandskontrol - kun fra [blitzer.de](../data-sources/) |
| `check_police` | Politikontrol - kun fra [blitzer.de](../data-sources/) |
| `police_report` | Politimelding - en trafikcentrals meddelelse, kun fra [blitzer.de](../data-sources/) |
