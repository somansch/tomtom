---
title: "Tipuri de raport"
description: "Cele treisprezece tipuri în care TomTom încadrează un raport și cele opt adăugate de celelalte surse."
---

TomTom încadrează fiecare raport într-o singură categorie. Cele treisprezece pe care le are și cheia fiecăreia:

| Cheie | Nume |
|---|---|
| `jam` | Ambuteiaj |
| `lane_closed` | Bandă închisă |
| `road_closed` | Drum închis |
| `road_works` | Lucrări |
| `accident` | Accident |
| `broken_down_vehicle` | Vehicul în pană |
| `dangerous_conditions` | Condiții periculoase |
| `fog` | Ceață |
| `rain` | Ploaie |
| `ice` | Polei |
| `wind` | Vânt |
| `flooding` | Inundație |
| `unknown` | Necunoscut |

Cheia este ceea ce conține atributul `type` și după care filtrează șablonul și evenimentele. Pe lângă categorie, fiecare raport conține formularea proprie a TomTom - `description`, „Lane closed; Left lane closed; Roadworks” - care spune adesea mai mult decât categoria.

Toate cele ale TomTom vin din aceleași cereri: dacă bifezi mai puține tipuri nu economisești nimic, doar le lași deoparte. Cele opt tipuri de radare, controale și anunțuri ale poliției vin de la celelalte surse - toate opt de la blitzer.de, patru dintre ele de la Lufop - și rămân goale până când este pornită o sursă; vezi [Surse de date](../data-sources/).

| Cheie | Nume |
|---|---|
| `camera_fixed` | Radar fix - doar de la [blitzer.de și Lufop](../data-sources/), ca secțiune proprie sub listă, cu câte un comutator pentru fiecare sursă |
| `camera_mobile` | Radar mobil - doar de la [blitzer.de și Lufop](../data-sources/), ca secțiune proprie sub listă, cu câte un comutator pentru fiecare sursă |
| `camera_trailer` | Radar pe remorcă - doar de la [blitzer.de](../data-sources/) |
| `camera_redlight` | Cameră de semafor - doar de la [blitzer.de și Lufop](../data-sources/), ca secțiune proprie sub listă, cu câte un comutator pentru fiecare sursă |
| `camera_section` | Control de viteză medie - doar de la [blitzer.de și Lufop](../data-sources/), ca secțiune proprie sub listă, cu câte un comutator pentru fiecare sursă |
| `check_distance` | Control de distanță - doar de la [blitzer.de](../data-sources/) |
| `check_police` | Control polițienesc - doar de la [blitzer.de](../data-sources/) |
| `police_report` | Anunț al poliției - buletinul unui centru de control al traficului, doar de la [blitzer.de](../data-sources/) |
