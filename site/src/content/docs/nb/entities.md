---
title: "Entitetene som opprettes"
description: "Hver sensor integrasjonen lager, enheten TomTom Generelt, og hvert attributt på en melding."
---

Hver oppføring gir disse entitetene. Sensorene får navn på språket i din Home Assistant:

| Entitet | Eksempel-ID | Beskrivelse |
|---|---|---|
| Antallssensor: **Meldinger** | `sensor.<entry>_reports` | Hvor mange meldinger oppføringen leverer – de nærmeste, begrenset til **Antall meldinger**; `in_range` sier hvor mange det er i alt. Attributtene fordeler antallet per type, har `last_update` og `new` – talt over de samme leverte meldingene, så de stemmer med kortets merke – og er det ene stedet der oppføringens innstillinger og tallene til en liverute kan leses: `search_mode`, `new_minutes`, `distance_unit`, og på en liverute `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` og `route_changed`. `incident_details_ok` er false når oppføringen er uten Incident Details – ingen igjen hos TomTom, eller dagsgrensen nådd – se [når en kvote er brukt opp](../quota/#når-en-kvote-er-brukt-opp). |
| Én `geo_location`-entitet per melding | `geo_location.<entry>_road_closed_a8` | Opprettes og fjernes etter hvert som meldinger dukker opp og forsvinner. Det finnes ikke noe fast antall entiteter. Får navn etter typen og veien, eller stedet der strekningen starter. |
| Tall: **Ny i** | `number.<entry>_new_for` | Hvor mange minutter en melding regnes som ny. Den samme innstillingen som i skjemaet med valg, plassert der sensoren den styrer, er oppført. Å endre den er den ene endringen som **ikke** bygger oppføringen opp på nytt. |
| Knapp: **Oppdater** | `button.<entry>_refresh` | Henter oppføringen med en gang, uansett intervall. Det samme som handlingen `tomtom.refresh`. |
| Diagnosesensor: **Sist oppdatert** | `sensor.<entry>_last_updated` | Når oppføringen sist hentet meldingene sine. |
| Antallssensorer: **Alle fotobokser**, **Nye fotobokser** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Hvor mange av de leverte meldingene som kommer fra blitzer.de eller Lufop, og hvor mange av dem som ble meldt innenfor oppføringens «ny»-vindu – de samme meldingene som **Meldinger** teller og kortet viser, så antallet nye er kortets merke. Antallet nye eldes av seg selv, én gang i minuttet, mellom hentingene. Antallet per kilde (`blitzer`, `lufop`) og per type som attributter, `in_range` for tallet utover grensen, og `sources_ok`: false når blitzer.de eller Lufop ikke svarer, og etter tre slike hentinger er meldingene deres borte fra antallet til de gjør det. Et kamera begge kildene melder, telles én gang, under begge. |
| Bare liverute: **Reisetid**, **Trafikkforsinkelse**, **Rutelengde** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Hvor lang tid ruten tar akkurat nå, hvor mye av det som er forsinkelse, og hvor lang den er – se [Rute (start/destinasjon)](../route/). |
| Diagnosesensor: **TomTom-forespørsler denne måneden** | `sensor.<entry>_tomtom_requests_this_month` | Hver forespørsel denne oppføringen har sendt til TomTom denne kalendermåneden, med antallet per API og forrige måneds total som attributter. Starter på null med måneden. Ved siden av den finnes én sensor til per API, deriblant **blitzer.de denne måneden** når den kilden er på. |
| Diagnosesensorer: **Incident Details denne måneden**, **Routing denne måneden**, **Geocoding denne måneden**, **Flytfliser denne måneden** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Det samme, én per API denne oppføringen belastes med, hver mot sin egen gratiskvote – flytflisene er dem et kort hentet mens det viste denne oppføringen. |

## TomTom Generelt

Oppføringen **⚙ TomTom Innstillinger** ([Sette opp](../setup/#tomtom-innstillinger)) har enheten **TomTom Generelt** med installasjonens totaler: alle oppføringer sammen, pluss det som ikke hører til noen, nøkkelkontrollen og flytflisene.

| Entitet | Eksempel-ID | Beskrivelse |
|---|---|---|
| **Alle forespørsler denne måneden** | `sensor.tomtom_general_all_requests_this_month` | Hver forespørsel i måneden, med antallet per API som attributter. |
| Binærsensor **Kvote i fare** | `binary_sensor.tomtom_general_quota_at_risk` | På når gratiskvoten til et API ventes å ta slutt denne måneden, når TomTom sier at en er brukt opp, og når dagsgrensen for Incident Details er nådd – se [Kvote](../quota/). Hvilke API-er som er i fare, og det ventede antallet for hvert API ved månedens slutt, som attributter; `used_up` lister opp dem TomTom avviser, og `incident_details_day_limit` og `incident_details_day_limit_reached` har dagsgrensen og om den er nådd i dag. |
| **Incident Details denne måneden**, **Routing denne måneden**, **Geocoding denne måneden**, **Reverse Geocoding denne måneden**, **Søk denne måneden**, **Flytfliser denne måneden**, og med en kilde på **blitzer.de denne måneden** og **Lufop i dag** | `sensor.tomtom_general_incident_details_this_month`, ... | Én per API – de seks som TomToms eget dashbord viser – hver med gratiskvoten som `free_per_month`, med `remaining` og `used_percent` ved siden av. |

## Oppføringens enhet

Hver oppføring får sin egen **enhet**, med samme navn som oppføringen. Feltet **modell** på enheten sier hvordan den søker: `Radius`, `Tracker` eller `Route`. Alle entitetene til en oppføring, også markørene, samles under det ene enhetskortet.

Hver `last_update` er øyeblikket oppføringen sist *hentet*, ikke øyeblikket dataene sist endret seg.

## Attributtene til en melding

`geo_location`-entiteten til hver melding har:

| Attributt | Beskrivelse |
|---|---|
| `state` | Avstand i km (eller miles). Fra områdets midtpunkt, fra sporeren, eller – på en rute – veien langs ruten fra starten til der meldingen begynner, så markørene leses som turen: denne ved km 3, den ved km 23. |
| `source` | `tomtom_<entry>`, visningsnavnet i små bokstaver og gjort om til en slug. Lar et kartkort velge én oppføring. |
| `area` | Visningsnavnet du ga denne oppføringen. |
| `type` | Typen, som en nøkkel – se [Typer melding](../kinds/). |
| `type_name` | Det samme i ord, på **serverspråket** under **Innstillinger → System → Generelt**: «Veiarbeid» på en norsk server. |
| `summary` | Hele meldingen på én lesbar linje, så et kort skriver ut ett felt i stedet for seks: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Typen, lengden på strekningen, minuttene den koster, hvor den er, og så TomToms egen ordlyd etter tankestreken. Bare tall TomTom har sendt, vises. |
| `description` | TomToms egen ordlyd om hva som skjer, på serverspråket der det finnes, for eksempel på engelsk: «Lane closed; Left lane closed; Carriageway reduced to one lane; Roadworks». |
| `events` | Det samme som en liste, hver med TomToms hendelseskode `code`, beskrivelsen `description` og kategorien `category`. |
| `id`, `short_id` | TomToms ID for hendelsen, og slutten av den etter den siste bindestreken – formen strekningene på en liverute oppgir, og det entiteten er registrert under: delen foran oppgir kilden TomTom fikk hendelsen fra, og varierer mellom regioner. En melding fra blitzer.de er registrert under ID-en til blitzer.de etter det ledende sifferet – `94657`, eller `98878-T1` for et kamera nummer to på samme sted – og en fra Lufop under Lufops ID. Begge kan settes i svartelisten. |
| `road`, `roads` | Veinumrene, «A8 / E52», og som en liste. Tomt på en gate. |
| `from`, `to`, `place` | Hvor strekningen starter og slutter, slik TomTom navngir det, og begge i ett stykke med veien. |
| `length` | Strekningen i meter. |
| `delay`, `delay_minutes` | Hva den koster: sekunder slik TomTom sender dem, og rundet opp til hele minutter. Mangler der TomTom ikke oppgir noen – på en stengt vei, for eksempel. På en rute er det forsinkelsen målt på ruten akkurat nå. |
| `speed`, `speed_unit` | På en melding fra en rute, hvor fort trafikken går gjennom strekningen, i systemets fartsenhet: km/h, eller mph i et imperisk system. |
| `magnitude`, `magnitude_name` | Hvor ille: `minor`, `moderate`, `major`, `indefinite` (en stengning) eller `unknown`, og ordet for det. |
| `probability` | `certain`, `probable`, `risk_of` eller `improbable`. |
| `created`, `created_at` | Når TomTom først meldte det – eller, for en melding på en rute som ennå ikke er slått opp, når denne oppføringen først så den: `2026-10-16 21:25:30` i lokal tid, og det samme som ISO 8601. |
| `ends_at` | Når TomTom venter at det tar slutt, ISO 8601, der det er oppgitt. |
| `polyline` | Veistrekningen, som en Google-kodet polylinje. [TomTom-kortet](../card/) tegner den som et bånd langs veien. |
| `end_latitude`, `end_longitude` | Den andre enden av strekningen; `latitude` og `longitude` er starten. |
| `reports`, `last_report_at` | Hvor mange førere som har meldt det, og når den siste gjorde det, på en melding fra fellesskapet. |
| `provider`, `providers` | Hvem som meldte det – `tomtom`, `blitzer` eller `lufop` – og hver kilde som har det. |
| `speed_limit`, `confirmed_at`, `confirmations` | På et kamera fra blitzer.de: fartsgrensen i km/h, når fellesskapet sist bekreftet det, og hvor ofte. |
| `url` | En lenke til meldingen. Fra blitzer.de: kartet til blitzer.de med meldingen åpnet – `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. Fra TomTom: TomToms ruteplanlegger sentrert på strekningen og zoomet slik at den får plass – `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; planleggeren har ingen side for en enkelt melding, så dette er stedet dens, og meldingen vises der når trafikkinformasjonen i planleggeren er på. Det er ikke noe språk i den: planleggeren velger leserens. Ingen på en melding fra Lufop. |
| `blitzer_key` | På en melding fra blitzer.de: den egne ID-en blitzer.de har for den, den som kartlenkene oppgir. |

Entitetens `icon` er typens eget – `mdi:car-multiple` for en kø, `mdi:excavator` for veiarbeid – og er det kortet tegner i markøren og i starten av en listeoppføring.
