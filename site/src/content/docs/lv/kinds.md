---
title: "Ziņojumu veidi"
description: "Trīspadsmit veidi, kuros TomTom iedala ziņojumus, un astoņi, ko pievieno papildu avoti."
---

TomTom katru ziņojumu iekļauj vienā kategorijā. Tās ir trīspadsmit, ar atslēgu, ko katra izmanto:

| Atslēga | Nosaukums |
|---|---|
| `jam` | Sastrēgums |
| `lane_closed` | Slēgta josla |
| `road_closed` | Slēgts ceļš |
| `road_works` | Ceļa darbi |
| `accident` | Avārija |
| `broken_down_vehicle` | Sabojājies transportlīdzeklis |
| `dangerous_conditions` | Bīstami apstākļi |
| `fog` | Migla |
| `rain` | Lietus |
| `ice` | Apledojums |
| `wind` | Vējš |
| `flooding` | Plūdi |
| `unknown` | Nezināms |

Atslēga ir tas, ko satur atribūts `type` un pēc kā filtrē projekts (blueprint) un notikumi. Blakus kategorijai katrs ziņojums nes TomTom paša formulējumu – `description`, „Slēgta josla; Slēgta kreisā josla; Ceļa darbi” –, kas bieži pasaka vairāk nekā kategorija.

Visi TomTom veidi nāk no tiem pašiem pieprasījumiem: atzīmēt mazāk veidu neko neietaupa, tie tikai tiek izlaisti. Astoņi radaru, pārbaužu un policijas paziņojumu veidi nāk no papildu avotiem – visi astoņi no blitzer.de, četri no tiem arī no Lufop – un paliek tukši, līdz avots ir ieslēgts; skat. [Datu avoti](../data-sources/).

| Atslēga | Nosaukums |
|---|---|
| `camera_fixed` | Stacionārs ātruma radars – tikai no [blitzer.de un Lufop](../data-sources/), kā atsevišķa daļa zem saraksta ar slēdzi katram avotam |
| `camera_mobile` | Mobilais ātruma radars – tikai no [blitzer.de un Lufop](../data-sources/), kā atsevišķa daļa zem saraksta ar slēdzi katram avotam |
| `camera_trailer` | Ātruma radara piekabe – tikai no [blitzer.de](../data-sources/) |
| `camera_redlight` | Sarkanās gaismas kamera – tikai no [blitzer.de un Lufop](../data-sources/), kā atsevišķa daļa zem saraksta ar slēdzi katram avotam |
| `camera_section` | Vidējā ātruma kontrole – tikai no [blitzer.de un Lufop](../data-sources/), kā atsevišķa daļa zem saraksta ar slēdzi katram avotam |
| `check_distance` | Distances pārbaude – tikai no [blitzer.de](../data-sources/) |
| `check_police` | Policijas pārbaude – tikai no [blitzer.de](../data-sources/) |
| `police_report` | Policijas paziņojums – satiksmes vadības centra paziņojums, tikai no [blitzer.de](../data-sources/) |
