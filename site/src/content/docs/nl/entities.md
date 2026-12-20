---
title: "Aangemaakte entiteiten"
description: "Elke sensor die de integratie maakt, het apparaat TomTom Algemeen, en elk attribuut van een melding."
---

Elk item levert deze entiteiten. De sensoren zijn genoemd in de taal van je Home Assistant:

| Entiteit | Voorbeeld-ID | Omschrijving |
|---|---|---|
| Telsensor: **Meldingen** | `sensor.<entry>_reports` | Hoeveel meldingen het item levert - de dichtstbijzijnde, begrensd door **Aantal meldingen**; `in_range` zegt hoeveel het er in totaal zijn. De attributen splitsen het aantal uit per soort, bevatten `last_update` en `new` - geteld over dezelfde geleverde meldingen, zodat ze kloppen met de badge van de kaart - en zijn de enige plek waar je de instellingen van het item en de cijfers van een live route kunt lezen: `search_mode`, `new_minutes`, `distance_unit`, en bij een live route `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` en `route_changed`. `incident_details_ok` is false zolang het item het zonder Incident Details moet doen - geen meer over bij TomTom, of de daglimiet bereikt - zie [als een quotum op is](../quota/#als-een-quotum-op-is). |
| Eén `geo_location`-entiteit per melding | `geo_location.<entry>_road_closed_a8` | Aangemaakt en verwijderd naarmate meldingen verschijnen en verdwijnen. Er is geen vaste voorraad entiteiten. Genoemd naar de soort en de weg, of de plaats waar het wegvak begint. |
| Getal: **Nieuw gedurende** | `number.<entry>_new_for` | Hoeveel minuten een melding als nieuw telt. Dezelfde instelling als in het optieformulier, geplaatst waar de sensor staat die ze regelt. Dit wijzigen is de ene wijziging die het item **niet** opnieuw opbouwt. |
| Knop: **Opnieuw laden** | `button.<entry>_refresh` | Vraagt het item meteen op, ongeacht het interval. Hetzelfde als de actie `tomtom.refresh`. |
| Diagnostische sensor: **Laatst bijgewerkt** | `sensor.<entry>_last_updated` | Wanneer het item zijn meldingen voor het laatst heeft opgevraagd. |
| Telsensoren: **Alle flitsers**, **Nieuwe flitsers** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Hoeveel van de geleverde meldingen van blitzer.de of Lufop komen, en hoeveel daarvan zijn gemeld binnen de periode "nieuw" van het item - dezelfde meldingen die **Meldingen** telt en de kaart toont, dus het aantal nieuwe is de badge van de kaart. Het aantal nieuwe veroudert vanzelf, één keer per minuut, tussen opvragingen door. Het aantal per bron (`blitzer`, `lufop`) en per soort als attributen, `in_range` voor het aantal voorbij de grens, en `sources_ok`: false zolang blitzer.de of Lufop niet antwoordt, en na drie zulke opvragingen zijn hun meldingen uit de telling tot dat weer gebeurt. Een flitser die beide bronnen melden, telt één keer, onder beide. |
| Alleen live route: **Reistijd**, **Verkeersvertraging**, **Routelengte** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Hoe lang de route op dit moment duurt, hoeveel daarvan vertraging is, en hoe lang ze is - zie [Route (start/bestemming)](../route/). |
| Diagnostische sensor: **TomTom-aanvragen deze maand** | `sensor.<entry>_tomtom_requests_this_month` | Elke aanvraag die dit item deze kalendermaand aan TomTom heeft gestuurd, met het aantal per API en het totaal van vorige maand als attributen. Begint elke maand bij nul. Daarnaast nog één sensor per API, waaronder **blitzer.de deze maand** zodra die bron aanstaat. |
| Diagnostische sensoren: **Incident Details deze maand**, **Routing deze maand**, **Geocoding deze maand**, **Stroomtegels deze maand** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Hetzelfde, één per API die dit item verbruikt, elk tegenover haar eigen gratis quotum - de stroomtegels zijn die welke een kaart ophaalde terwijl ze dit item toonde. |

## TomTom Algemeen

Het item **⚙ TomTom Instellingen** ([Instellen](../setup/#tomtom-instellingen)) heeft het apparaat **TomTom Algemeen** met de totalen van de installatie: alle items samen, plus wat bij geen enkel item hoort, de controle van de sleutel en de stroomtegels.

| Entiteit | Voorbeeld-ID | Omschrijving |
|---|---|---|
| **Alle aanvragen deze maand** | `sensor.tomtom_general_all_requests_this_month` | Elke aanvraag van de maand, met het aantal per API als attributen. |
| Binaire sensor **Quotum in gevaar** | `binary_sensor.tomtom_general_quota_at_risk` | Aan zolang het gratis quotum van een API deze maand naar verwachting opraakt, zolang TomTom zegt dat er een op is, en zolang de daglimiet voor Incident Details bereikt is - zie [Quotum](../quota/). Welke API's in gevaar zijn, en het verwachte aantal van elke API tegen het eind van de maand, als attributen; `used_up` noemt de API's die TomTom weigert, en `incident_details_day_limit` en `incident_details_day_limit_reached` bevatten de daglimiet en of die vandaag bereikt is. |
| **Incident Details deze maand**, **Routing deze maand**, **Geocoding deze maand**, **Reverse Geocoding deze maand**, **Zoeken deze maand**, **Stroomtegels deze maand**, en met een bron aan **blitzer.de deze maand** en **Lufop vandaag** | `sensor.tomtom_general_incident_details_this_month`, ... | Eén per API - de zes die TomToms eigen dashboard vermeldt - elk met haar gratis quotum als `free_per_month`, en daarnaast `remaining` en `used_percent`. |

## Het apparaat van het item

Elk item krijgt een eigen **apparaat**, genoemd naar het item. Het veld **model** van het apparaat zegt hoe het zoekt: `Radius`, `Tracker` of `Route`. Alle entiteiten van een item, markeringen inbegrepen, staan gegroepeerd onder die ene apparaatkaart.

Elke `last_update` is het moment waarop het item voor het laatst *ophaalde*, niet het moment waarop zijn gegevens voor het laatst veranderden.

## Attributen van een melding

De `geo_location`-entiteit van elke melding bevat:

| Attribuut | Omschrijving |
|---|---|
| `state` | Afstand in km (of mijl). Vanaf het middelpunt van het gebied, vanaf de tracker, of - op een route - de weg langs de route van de start tot waar de melding begint, zodat de markeringen lezen als de rit: deze bij km 3, die bij km 23. |
| `source` | `tomtom_<entry>`, de weergavenaam in kleine letters en als slug. Hiermee kan een landkaart één item kiezen. |
| `area` | De weergavenaam die je dit item hebt gegeven. |
| `type` | De soort, als sleutel - zie [Soorten melding](../kinds/). |
| `type_name` | Hetzelfde in woorden, in de taal van de **server** onder **Instellingen → Systeem → Algemeen**: "Wegwerkzaamheden" op een Nederlandse. |
| `summary` | De hele melding in één leesbare regel, zodat een kaart één veld toont in plaats van zes: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. De soort, de lengte van het wegvak, de minuten die het kost, waar het is, dan TomToms eigen bewoording na het streepje. Alleen cijfers die TomTom heeft gestuurd, verschijnen. |
| `description` | TomToms eigen bewoording van wat er aan de hand is, in de taal van de server waar TomTom die heeft; in het Engels bijvoorbeeld: "Lane closed; Left lane closed; Carriageway reduced to one lane; Roadworks". |
| `events` | Hetzelfde als lijst, elk met de `code` van TomToms gebeurtenis, de `description` en de `category`. |
| `id`, `short_id` | TomToms ID van het incident, en het stuk na het laatste streepje - de vorm die de secties van een live route noemen, en waaronder de entiteit wordt bijgehouden: het deel ervoor noemt de bron waar TomTom het incident vandaan heeft en verschilt per regio. Een melding van blitzer.de wordt bijgehouden onder het ID van blitzer.de na het eerste cijfer - `94657`, of `98878-T1` voor een tweede flitser op dezelfde plek - en een van Lufop onder het ID van Lufop. Elk daarvan kan in de blacklist. |
| `road`, `roads` | De wegnummers, "A8 / E52", en als lijst. Leeg bij een straat. |
| `from`, `to`, `place` | Waar het wegvak begint en eindigt, zoals TomTom het noemt, en beide in één stuk met de weg. |
| `length` | Het wegvak in meters. |
| `delay`, `delay_minutes` | Wat het kost: seconden zoals TomTom ze stuurt, en naar boven afgerond op hele minuten. Ontbreekt waar TomTom er geen geeft - bijvoorbeeld bij een wegafsluiting. Op een route de vertraging die op dit moment op de route is gemeten. |
| `speed`, `speed_unit` | Bij de melding van een route hoe snel het verkeer door het wegvak rijdt, in de snelheidseenheid van het systeem: km/h, of mph op een imperiaal systeem. |
| `magnitude`, `magnitude_name` | Hoe erg: `minor`, `moderate`, `major`, `indefinite` (een afsluiting) of `unknown`, en het woord ervoor. |
| `probability` | `certain`, `probable`, `risk_of` of `improbable`. |
| `created`, `created_at` | Wanneer TomTom het voor het eerst meldde - of, bij de melding van een route waarvan de details nog niet zijn opgehaald, wanneer dit item haar voor het eerst zag: `2026-10-16 21:25:30` in lokale tijd, en hetzelfde als ISO 8601. |
| `ends_at` | Wanneer TomTom verwacht dat het eindigt, ISO 8601, waar het dat zegt. |
| `polyline` | Het wegvak, als door Google gecodeerde polyline. De [TomTom-kaart](../card/) tekent het als band langs de weg. |
| `end_latitude`, `end_longitude` | Het verre eind van dat wegvak; `latitude` en `longitude` zijn het begin. |
| `reports`, `last_report_at` | Hoeveel bestuurders het meldden en wanneer de laatste dat deed, bij een melding van de community. |
| `provider`, `providers` | Wie het meldde - `tomtom`, `blitzer` of `lufop` - en elke bron die het vermeldt. |
| `speed_limit`, `confirmed_at`, `confirmations` | Bij een flitser van blitzer.de: de limiet in km/h, wanneer de community hem voor het laatst bevestigde en hoe vaak. |
| `url` | Een link naar de melding. Van blitzer.de: de kaart van blitzer.de met de melding geopend - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. Van TomTom: TomToms routeplanner gecentreerd op het wegvak en zo ingezoomd dat het past - `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; de planner heeft geen pagina voor één melding, dus dit is de plek ervan, en de melding is daar te zien als de verkeersinformatie van de planner aanstaat. Er zit geen taal in: de planner kiest die van de lezer. Geen bij een melding van Lufop. |
| `blitzer_key` | Bij een melding van blitzer.de: het eigen ID van blitzer.de ervoor, dat in de kaartlinks staat. |

Het `icon` van de entiteit is dat van de soort - `mdi:car-multiple` voor een file, `mdi:excavator` voor wegwerkzaamheden - en is wat de kaart tekent in de markering en aan het begin van een item in de lijst.
