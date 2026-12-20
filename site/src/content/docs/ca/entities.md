---
title: "Entitats creades"
description: "Tots els sensors que crea la integració, el dispositiu TomTom General i tots els atributs d'una incidència."
---

Cada entrada crea aquestes entitats. Els sensors porten el nom en l'idioma del teu Home Assistant:

| Entitat | ID d'exemple | Descripció |
|---|---|---|
| Sensor de recompte: **Incidències** | `sensor.<entry>_reports` | Quantes incidències lliura l'entrada - les més properes, amb el límit de **Nombre d'incidències**; `in_range` diu quantes n'hi ha en total. Els seus atributs desglossen el recompte per tipus, porten `last_update` i `new` - comptat sobre les mateixes incidències lliurades, de manera que coincideix amb la insígnia de la targeta - i són l'únic lloc on es poden llegir la configuració de l'entrada i les xifres d'una ruta en directe: `search_mode`, `new_minutes`, `distance_unit` i, en una ruta en directe, `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` i `route_changed`. `incident_details_ok` és false mentre l'entrada es queda sense Incident Details - no en queda cap a TomTom, o s'ha arribat al límit del dia - vegeu [quan s'esgota una quota](../quota/#quan-sesgota-una-quota). |
| Una entitat `geo_location` per incidència | `geo_location.<entry>_road_closed_a8` | Es creen i es treuen a mesura que les incidències apareixen i desapareixen. No hi ha un conjunt fix d'entitats. Porten el nom del tipus i de la carretera, o del lloc on comença el tram. |
| Número: **Nova durant** | `number.<entry>_new_for` | Quants minuts una incidència compta com a nova. La mateixa opció que al formulari d'opcions, posada al costat del sensor que governa. Canviar-la és l'únic canvi que **no** torna a carregar l'entrada. |
| Botó: **Actualitza** | `button.<entry>_refresh` | Consulta l'entrada ara mateix, sigui quin sigui el seu interval. El mateix que l'acció `tomtom.refresh`. |
| Sensor de diagnòstic: **Última actualització** | `sensor.<entry>_last_updated` | Quan l'entrada va consultar els seus avisos per darrera vegada. |
| Sensors de recompte: **Tots els radars**, **Radars nous** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Quantes de les incidències lliurades venen de blitzer.de o Lufop, i quantes d'aquestes es van informar dins del termini de «nova» de l'entrada - les mateixes incidències que compta **Incidències** i que mostra la targeta, de manera que el recompte de nous és la insígnia de la targeta. El recompte de nous envelleix sol, una vegada per minut, entre consultes. El recompte per font (`blitzer`, `lufop`) i per tipus com a atributs, `in_range` per al nombre més enllà del límit, i `sources_ok`: false mentre blitzer.de o Lufop no respon, i després de tres consultes així les seves incidències desapareixen del recompte fins que respongui. Un radar que informen totes dues fonts compta una vegada, sota totes dues. |
| Només ruta en directe: **Temps de viatge**, **Retard per trànsit**, **Longitud de la ruta** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Quant es triga ara mateix, quina part és retard i com de llarga és la ruta - vegeu [Ruta (origen/destinació)](../route/). |
| Sensor de diagnòstic: **Peticions a TomTom aquest mes** | `sensor.<entry>_tomtom_requests_this_month` | Totes les peticions que aquesta entrada ha enviat a TomTom aquest mes natural, amb el recompte per API i el total del mes passat com a atributs. Comença de zero amb el mes. Al costat hi ha un sensor més per API, entre ells **blitzer.de aquest mes** quan aquesta font està activada. |
| Sensors de diagnòstic: **Incident Details aquest mes**, **Routing aquest mes**, **Geocoding aquest mes**, **Tessel·les de flux aquest mes** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | El mateix, un per cada API que es carrega a aquesta entrada, cadascun amb la seva quota gratuïta - les tessel·les de flux són les que una targeta ha obtingut mentre mostrava aquesta entrada. |

## TomTom General

L'entrada **⚙ TomTom Configuració** ([Configuració](../setup/#tomtom-configuració)) porta el dispositiu **TomTom General** amb els totals de la instal·lació: totes les entrades juntes, més el que no pertany a cap, la comprovació de la clau i les tessel·les de flux.

| Entitat | ID d'exemple | Descripció |
|---|---|---|
| **Totes les peticions aquest mes** | `sensor.tomtom_general_all_requests_this_month` | Totes les peticions del mes, amb el recompte per API com a atributs. |
| Sensor binari **Quota en risc** | `binary_sensor.tomtom_general_quota_at_risk` | Activat mentre es preveu que la quota gratuïta d'una API s'esgoti aquest mes, mentre TomTom diu que una està esgotada, i mentre s'ha arribat al límit del dia d'Incident Details - vegeu [Quota](../quota/). Quines API estan en risc, i el recompte previst de cada API a final de mes, com a atributs; `used_up` enumera les que TomTom rebutja, i `incident_details_day_limit` i `incident_details_day_limit_reached` porten el límit del dia i si avui s'hi ha arribat. |
| **Incident Details aquest mes**, **Routing aquest mes**, **Geocoding aquest mes**, **Reverse Geocoding aquest mes**, **Cerca aquest mes**, **Tessel·les de flux aquest mes**, i amb una font activada **blitzer.de aquest mes** i **Lufop avui** | `sensor.tomtom_general_incident_details_this_month`, ... | Un per API - les sis que enumera el tauler del mateix TomTom - cadascun amb la seva quota gratuïta com a `free_per_month`, i `remaining` i `used_percent` al costat. |

## El dispositiu de l'entrada

Cada entrada té un **dispositiu** propi, amb el nom de l'entrada. El camp **model** del dispositiu diu com cerca: `Radius`, `Tracker` o `Route`. Totes les entitats d'una entrada, marcadors inclosos, s'agrupen sota aquesta única fitxa de dispositiu.

Cada `last_update` és el moment en què l'entrada va fer l'última *consulta*, no el moment en què les seves dades van canviar per última vegada.

## Atributs d'una incidència

L'entitat `geo_location` de cada incidència porta:

| Atribut | Descripció |
|---|---|
| `state` | Distància en km (o milles). Des del punt central de l'àrea, des del rastrejador o - en una ruta - el camí al llarg de la ruta des del seu inici fins on comença la incidència, de manera que els marcadors es llegeixen com el viatge: aquesta al km 3, aquella al km 23. |
| `source` | `tomtom_<entry>`, el nom per mostrar en minúscules i convertit en identificador. Permet que una targeta de mapa triï una entrada. |
| `area` | El nom per mostrar que has donat a aquesta entrada. |
| `type` | El tipus, com a clau - vegeu [Tipus d'incidència](../kinds/). |
| `type_name` | El mateix en paraules, en l'idioma del **servidor** a **Configuració → Sistema → General**: «Obres» en un de català. |
| `summary` | Tota la incidència en una línia llegible, de manera que una targeta mostra un camp en lloc de sis: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. El tipus, la longitud del tram, els minuts que costa, on és, i després del guió el text propi de TomTom. Només hi surten les xifres que TomTom ha enviat. |
| `description` | El text propi de TomTom sobre el que passa, en l'idioma del servidor quan el té: «Carril tallat; Carril esquerre tallat; Calçada reduïda a un carril; Obres». |
| `events` | El mateix com a llista, cada element amb el `code` d'esdeveniment de TomTom, la seva `description` i la seva `category`. |
| `id`, `short_id` | L'id de TomTom per a la incidència, i la part final després de l'últim guió - la forma que anomenen les seccions d'una ruta en directe, i sota la qual es registra l'entitat: la part d'abans anomena la font d'on TomTom ha tret la incidència i difereix segons la regió. Una incidència de blitzer.de es registra sota l'id de blitzer.de després de la seva xifra inicial - `94657`, o `98878-T1` per a un segon radar al mateix lloc - i una de Lufop sota l'id de Lufop. Tots dos serveixen per a la llista negra. |
| `road`, `roads` | Els números de carretera, «A8 / E52», i com a llista. Buit en un carrer. |
| `from`, `to`, `place` | On comença i on acaba el tram, tal com ho anomena TomTom, i tot plegat en una sola peça amb la carretera. |
| `length` | El tram en metres. |
| `delay`, `delay_minutes` | El que costa: segons tal com els envia TomTom, i arrodonit amunt a minuts sencers. No hi és quan TomTom no en dona cap - en una carretera tallada, per exemple. En una ruta, el retard que s'hi mesura ara mateix. |
| `speed`, `speed_unit` | En la incidència d'una ruta, a quina velocitat es mou el trànsit pel tram, en la unitat de velocitat del sistema: km/h, o mph en un sistema imperial. |
| `magnitude`, `magnitude_name` | Com de greu: `minor`, `moderate`, `major`, `indefinite` (un tall) o `unknown`, i la paraula corresponent. |
| `probability` | `certain`, `probable`, `risk_of` o `improbable`. |
| `created`, `created_at` | Quan TomTom la va informar per primer cop - o, per a la incidència d'una ruta els detalls de la qual encara no s'han demanat, quan aquesta entrada la va veure per primer cop: `2026-10-16 21:25:30` en hora local, i el mateix en ISO 8601. |
| `ends_at` | Quan TomTom preveu que acabi, ISO 8601, si ho diu. |
| `polyline` | El tram de carretera, com a polilínia codificada de Google. La [targeta de TomTom](../card/) el dibuixa com una franja al llarg de la carretera. |
| `end_latitude`, `end_longitude` | L'altre extrem d'aquest tram; `latitude` i `longitude` en són l'inici. |
| `reports`, `last_report_at` | Quants conductors l'han informada i quan ho va fer l'últim, en un avís de la comunitat. |
| `provider`, `providers` | Qui l'ha informada - `tomtom`, `blitzer` o `lufop` - i totes les fonts que la tenen. |
| `speed_limit`, `confirmed_at`, `confirmations` | En un radar de blitzer.de: el seu límit en km/h, quan el va confirmar la comunitat per última vegada i quantes vegades. |
| `url` | Un enllaç a la incidència. De blitzer.de: el mapa de blitzer.de amb l'avís obert - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. De TomTom: el planificador de rutes de TomTom centrat en el tram i amb el zoom ajustat - `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; el planificador no té cap pàgina per a una sola incidència, de manera que aquest és el seu lloc, i la incidència s'hi veu quan la informació de trànsit del planificador està activada. No porta cap idioma: el planificador tria el del lector. Cap en una incidència de Lufop. |
| `blitzer_key` | En un avís de blitzer.de: l'id propi de blitzer.de, el que anomenen els enllaços del seu mapa. |

L'`icon` de l'entitat és el del tipus - `mdi:car-multiple` per a un embús, `mdi:excavator` per a unes obres - i és el que la targeta dibuixa al marcador i a l'inici d'una entrada de la llista.
