---
title: "Skapade entiteter"
description: "Varje sensor integrationen skapar, enheten TomTom Allmänt och varje attribut på en rapport."
---

Varje post skapar de här entiteterna. Sensorerna får sina namn på språket i din Home Assistant:

| Entitet | Exempel-id | Beskrivning |
|---|---|---|
| Antalssensor: **Rapporter** | `sensor.<entry>_reports` | Hur många rapporter posten levererar - de närmaste, begränsade av **Antal rapporter**; `in_range` säger hur många det finns totalt. Dess attribut delar upp antalet per typ, innehåller `last_update` och `new` - räknat över samma levererade rapporter, så att de stämmer med kortets märke - och är det enda stället där postens inställningar och en live-rutts siffror kan läsas: `search_mode`, `new_minutes`, `distance_unit`, och på en live-rutt `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` och `route_changed`. `incident_details_ok` är false medan posten är utan Incident Details - inga kvar hos TomTom, eller dagsgränsen nådd - se [när en kvot är förbrukad](../quota/#när-en-kvot-är-förbrukad). |
| En `geo_location`-entitet per rapport | `geo_location.<entry>_road_closed_a8` | Skapas och tas bort när rapporter dyker upp och försvinner. Det finns ingen fast uppsättning entiteter. Får sitt namn efter typen och vägen, eller platsen där sträckan börjar. |
| Tal: **Ny i** | `number.<entry>_new_for` | Hur många minuter en rapport räknas som ny. Samma inställning som i alternativformuläret, placerad där sensorn den styr listas. Att ändra den är den enda ändring som **inte** bygger om posten. |
| Knapp: **Uppdatera** | `button.<entry>_refresh` | Hämtar posten direkt, oavsett dess intervall. Samma som åtgärden `tomtom.refresh`. |
| Diagnossensor: **Senast uppdaterad** | `sensor.<entry>_last_updated` | När posten senast hämtade sina rapporter. |
| Antalssensorer: **Alla fartkameror**, **Nya fartkameror** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Hur många av de levererade rapporterna som kommer från blitzer.de eller Lufop, och hur många av dem som rapporterades inom postens tidsfönster för ”ny” - samma rapporter som **Rapporter** räknar och kortet visar, så antalet nya är det på kortets märke. Antalet nya åldras av sig självt, en gång i minuten, mellan hämtningarna. Antalet per källa (`blitzer`, `lufop`) och per typ som attribut, `in_range` för antalet utöver gränsen, och `sources_ok`: false medan blitzer.de eller Lufop inte svarar, och efter tre sådana hämtningar är deras rapporter borta ur antalet tills den svarar. En kamera som båda källorna rapporterar räknas en gång, under båda. |
| Bara live-rutt: **Restid**, **Trafikfördröjning**, **Ruttlängd** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Hur lång tid rutten tar just nu, hur mycket av det som är fördröjning, och hur lång den är - se [Rutt (start/mål)](../route/). |
| Diagnossensor: **TomTom-förfrågningar den här månaden** | `sensor.<entry>_tomtom_requests_this_month` | Varje förfrågan posten har skickat till TomTom den här kalendermånaden, med antalet per API och förra månadens total som attribut. Börjar på noll varje månad. Bredvid den en sensor till per API, bland dem **blitzer.de den här månaden** när den källan är på. |
| Diagnossensorer: **Incident Details den här månaden**, **Routing den här månaden**, **Geocoding den här månaden**, **Flödesrutor den här månaden** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Detsamma, en per API som posten belastas för, var och en mot sin egen kostnadsfria kvot - där flödesrutorna är de som ett kort hämtade medan det visade den här posten. |

## TomTom Allmänt

Posten **⚙ TomTom Inställningar** ([Konfigurera](../setup/#tomtom-inställningar)) har enheten **TomTom Allmänt** med installationens totaler: alla poster tillsammans, plus det som inte hör till någon, nyckelkontrollen och flödesrutorna.

| Entitet | Exempel-id | Beskrivning |
|---|---|---|
| **Alla förfrågningar den här månaden** | `sensor.tomtom_general_all_requests_this_month` | Månadens alla förfrågningar, med antalet per API som attribut. |
| Binär sensor **Kvot i fara** | `binary_sensor.tomtom_general_quota_at_risk` | På medan ett API:s kostnadsfria kvot väntas ta slut den här månaden, medan TomTom säger att en är förbrukad, och medan dagsgränsen för Incident Details är nådd - se [Kvot](../quota/). Vilka API:er som är i fara, och varje API:s väntade antal vid månadens slut, som attribut; `used_up` listar dem som TomTom avvisar, och `incident_details_day_limit` och `incident_details_day_limit_reached` anger dagsgränsen och om den har nåtts i dag. |
| **Incident Details den här månaden**, **Routing den här månaden**, **Geocoding den här månaden**, **Reverse Geocoding den här månaden**, **Sökning den här månaden**, **Flödesrutor den här månaden**, och med en källa på **blitzer.de den här månaden** och **Lufop i dag** | `sensor.tomtom_general_incident_details_this_month`, ... | En per API - de sex som TomToms egen instrumentpanel listar - var och en med sin kostnadsfria kvot som `free_per_month`, med `remaining` och `used_percent` bredvid. |

## Postens enhet

Varje post får en egen **enhet**, uppkallad efter posten. Enhetens fält **modell** säger hur den söker: `Radius`, `Tracker` eller `Route`. Alla postens entiteter, även markörerna, samlas under det enhetskortet.

Varje `last_update` är ögonblicket då posten senast *hämtade*, inte då dess data senast ändrades.

## En rapports attribut

Varje rapports `geo_location`-entitet har:

| Attribut | Beskrivning |
|---|---|
| `state` | Avstånd i km (eller miles). Från områdets mittpunkt, från spåraren, eller - på en rutt - vägen längs rutten från dess start till där rapporten börjar, så att markörerna läses som resan: den här vid km 3, den där vid km 23. |
| `source` | `tomtom_<entry>`, visningsnamnet med små bokstäver och omgjort till en slug. Låter ett kartkort välja en post. |
| `area` | Visningsnamnet du gav den här posten. |
| `type` | Typen, som en nyckel - se [Typer av rapport](../kinds/). |
| `type_name` | Detsamma i ord, på **serverns** språk under **Inställningar → System → Allmänt**: ”Vägarbete” på en svensk. |
| `summary` | Hela rapporten på en läsbar rad, så att ett kort skriver ut ett fält i stället för sex: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Typen, sträckans längd, minuterna den kostar, var den är, sedan TomToms egen formulering efter strecket. Bara siffror som TomTom skickat förekommer. |
| `description` | TomToms egen formulering av vad som pågår, på serverns språk där den finns: ”Lane closed; Left lane closed; Carriageway reduced to one lane; Roadworks” på en engelsk. |
| `events` | Detsamma som en lista, var och en med TomToms händelsekod `code`, dess `description` och dess `category`. |
| `id`, `short_id` | TomToms id för händelsen, och dess slut efter det sista bindestrecket - formen som en live-rutts avsnitt anger, och det som entiteten förs under: delen före anger källan TomTom tog händelsen från och skiljer sig mellan regioner. En rapport från blitzer.de förs under blitzer.de:s id utan dess inledande siffra - `94657`, eller `98878-T1` för en andra kamera på samma plats - och en från Lufop under Lufops id. Båda formerna fungerar i svartlistan. |
| `road`, `roads` | Vägnumren, ”A8 / E52”, och som en lista. Tomt på en gata. |
| `from`, `to`, `place` | Var sträckan börjar och slutar, så som TomTom benämner det, och båda i ett stycke med vägen. |
| `length` | Sträckan i meter. |
| `delay`, `delay_minutes` | Vad den kostar: sekunder så som TomTom skickar dem, och avrundat uppåt till hela minuter. Saknas där TomTom inte anger något - på en vägavstängning, till exempel. På en rutt fördröjningen som mäts på rutten just nu. |
| `speed`, `speed_unit` | På en rutts rapport, hur fort trafiken rör sig genom sträckan, i systemets hastighetsenhet: km/h, eller mph på ett imperialt system. |
| `magnitude`, `magnitude_name` | Hur illa: `minor`, `moderate`, `major`, `indefinite` (en avstängning) eller `unknown`, och ordet för det. |
| `probability` | `certain`, `probable`, `risk_of` eller `improbable`. |
| `created`, `created_at` | När TomTom först rapporterade den - eller, för en rutts rapport vars uppslagning inte har gjorts ännu, när posten först såg den: `2026-10-16 21:25:30` i lokal tid, och detsamma som ISO 8601. |
| `ends_at` | När TomTom väntar att den tar slut, ISO 8601, där det anges. |
| `polyline` | Vägsträckan, som en Google-kodad polylinje. [TomTom-kortet](../card/) ritar den som ett band längs vägen. |
| `end_latitude`, `end_longitude` | Den bortre änden av den sträckan; `latitude` och `longitude` är dess början. |
| `reports`, `last_report_at` | Hur många förare som rapporterade den och när den senaste gjorde det, på en communityrapport. |
| `provider`, `providers` | Vem som rapporterade den - `tomtom`, `blitzer` eller `lufop` - och varje källa som listar den. |
| `speed_limit`, `confirmed_at`, `confirmations` | På en kamera från blitzer.de: dess gräns i km/h, när communityn senast bekräftade den och hur ofta. |
| `url` | En länk till rapporten. Från blitzer.de: blitzer.de:s karta med rapporten öppnad - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. Från TomTom: TomToms ruttplanerare centrerad på sträckan och zoomad så att den får plats - `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; planeraren har ingen sida för en enskild rapport, så det här är dess plats, och rapporten visas där när planerarens trafikinformation är på. Inget språk i den: planeraren väljer läsarens. Ingen på en rapport från Lufop. |
| `blitzer_key` | På en rapport från blitzer.de: blitzer.de:s eget id för den, det som dess kartlänkar anger. |

Entitetens `icon` är typens egen - `mdi:car-multiple` för en kö, `mdi:excavator` för ett vägarbete - och är det som kortet ritar i markören och i början av en post i listan.
