---
title: "Oprettede entiteter"
description: "Hver sensor, integrationen laver, enheden TomTom Generelt og hver attribut på en melding."
---

Hver post laver disse entiteter. Sensorerne er navngivet på din Home Assistants sprog:

| Entitet | Eksempel på ID | Beskrivelse |
|---|---|---|
| Antalssensor: **Meldinger** | `sensor.<entry>_reports` | Hvor mange meldinger posten leverer - de nærmeste, begrænset af **Antal meldinger**; `in_range` siger, hvor mange der er i alt. Dens attributter opdeler antallet pr. type, bærer `last_update` og `new` - talt over de samme leverede meldinger, så de stemmer med kortets mærke - og er det ene sted, hvor postens indstillinger og en live rutes tal kan læses: `search_mode`, `new_minutes`, `distance_unit` og på en live rute `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` og `route_changed`. `incident_details_ok` er false, mens posten er uden Incident Details - ingen tilbage hos TomTom, eller dagens grænse nået - se [når en kvote er brugt op](../quota/#når-en-kvote-er-brugt-op). |
| Én `geo_location`-entitet pr. melding | `geo_location.<entry>_road_closed_a8` | Oprettes og fjernes, efterhånden som meldinger dukker op og forsvinder. Der er intet fast sæt af entiteter. Navngivet efter typen og vejen, eller stedet, hvor strækningen begynder. |
| Tal: **Ny i** | `number.<entry>_new_for` | Hvor mange minutter en melding tæller som ny. Den samme indstilling som i formularen, lagt der, hvor den sensor, den styrer, står. At ændre den er den eneste ændring, der **ikke** bygger posten op igen. |
| Knap: **Opdatér** | `button.<entry>_refresh` | Henter posten med det samme, uanset dens interval. Det samme som handlingen `tomtom.refresh`. |
| Diagnosesensor: **Sidst opdateret** | `sensor.<entry>_last_updated` | Hvornår posten sidst hentede sine meldinger. |
| Antalssensorer: **Alle fartkameraer**, **Nye fartkameraer** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Hvor mange af de leverede meldinger der kommer fra blitzer.de eller Lufop, og hvor mange af dem der blev meldt inden for postens tidsrum for "ny" - de samme meldinger, som **Meldinger** tæller og kortet viser, så antallet af nye er kortets mærke. Antallet af nye ældes af sig selv, én gang i minuttet, mellem forespørgsler. Antallet pr. kilde (`blitzer`, `lufop`) og pr. type som attributter, `in_range` for antallet ud over grænsen, og `sources_ok`: false, mens blitzer.de eller Lufop ikke svarer, og efter tre sådanne forespørgsler er deres meldinger væk fra antallet, indtil den svarer igen. Et kamera, begge kilder melder, tæller én gang, under begge. |
| Kun live rute: **Rejsetid**, **Trafikforsinkelse**, **Rutelængde** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Hvor længe ruten tager lige nu, hvor meget af det der er forsinkelse, og hvor lang den er - se [Rute (start/destination)](../route/). |
| Diagnosesensor: **TomTom-anmodninger denne måned** | `sensor.<entry>_tomtom_requests_this_month` | Hver anmodning, denne post har sendt til TomTom i denne kalendermåned, med antallet pr. API og sidste måneds samlede tal som attributter. Begynder ved nul med måneden. Én sensor mere pr. API ved siden af, heriblandt **blitzer.de denne måned**, når den kilde er slået til. |
| Diagnosesensorer: **Incident Details denne måned**, **Routing denne måned**, **Geocoding denne måned**, **Flowfliser denne måned** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Det samme, én pr. API, denne post belaster, hver op imod sin egen gratis kvote - flowfliserne er dem, et kort har hentet, mens det viste denne post. |

## TomTom Generelt

Posten **⚙ TomTom Indstillinger** ([Opsætning](../setup/#tomtom-indstillinger)) har enheden **TomTom Generelt** med installationens samlede tal: alle poster tilsammen plus det, der ikke hører til nogen, kontrollen af nøglen og flowfliserne.

| Entitet | Eksempel på ID | Beskrivelse |
|---|---|---|
| **Alle anmodninger denne måned** | `sensor.tomtom_general_all_requests_this_month` | Hver anmodning i måneden, med antallet pr. API som attributter. |
| Binær sensor **Kvote i fare** | `binary_sensor.tomtom_general_quota_at_risk` | Slået til, mens et API's gratis kvote ventes at slippe op i denne måned, mens TomTom siger, at en er brugt op, og mens dagens grænse for Incident Details er nået - se [Kvote](../quota/). Hvilke API'er der er i fare, og hvert API's forventede antal ved månedens udgang, som attributter; `used_up` nævner dem, TomTom afviser, og `incident_details_day_limit` og `incident_details_day_limit_reached` bærer dagens grænse, og om den er nået i dag. |
| **Incident Details denne måned**, **Routing denne måned**, **Geocoding denne måned**, **Reverse Geocoding denne måned**, **Søgning denne måned**, **Flowfliser denne måned** og med en kilde slået til **blitzer.de denne måned** og **Lufop i dag** | `sensor.tomtom_general_incident_details_this_month`, ... | Én pr. API - de seks, som TomToms eget dashboard viser - hver med sin gratis kvote som `free_per_month`, med `remaining` og `used_percent` ved siden af. |

## Postens enhed

Hver post får sin egen **enhed**, navngivet efter posten. Enhedens felt **model** siger, hvordan den søger: `Radius`, `Tracker` eller `Route`. Alle en posts entiteter, også markørerne, samles under den ene enhed.

Hver `last_update` er det øjeblik, posten sidst *hentede*, ikke det øjeblik, dens data sidst ændrede sig.

## En meldings attributter

Hver meldings `geo_location`-entitet har:

| Attribut | Beskrivelse |
|---|---|
| `state` | Afstand i km (eller miles). Fra områdets midtpunkt, fra trackeren eller - på en rute - vejen langs ruten fra dens start til der, hvor meldingen begynder, så markørerne læses som turen: den her ved km 3, den der ved km 23. |
| `source` | `tomtom_<entry>`, visningsnavnet med små bogstaver og omsat til en slug. Lader et landkort vælge én post. |
| `area` | Det visningsnavn, du gav denne post. |
| `type` | Typen, som nøgle - se [Typer af melding](../kinds/). |
| `type_name` | Det samme i ord, på **serverens** sprog under **Indstillinger → System → Generelt**: "Vejarbejde" på en dansk. |
| `summary` | Hele meldingen på én læselig linje, så et kort skriver ét felt i stedet for seks: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Typen, strækningens længde, minutterne den koster, hvor den er, og så TomToms egen ordlyd efter tankestregen. Kun tal, TomTom har sendt, står der. |
| `description` | TomToms egen ordlyd om, hvad der sker, på serverens sprog, hvor det har en: "Vognbane spærret; Venstre vognbane spærret; Kørebane indsnævret til én vognbane; Vejarbejde". |
| `events` | Det samme som en liste, hver med TomToms hændelses-`code`, dens `description` og dens `category`. |
| `id`, `short_id` | TomToms id for hændelsen, og dets ende efter den sidste bindestreg - den form, en live rutes afsnit nævner, og det, entiteten føres under: delen før den nævner den kilde, TomTom tog hændelsen fra, og varierer mellem regioner. En melding fra blitzer.de føres under blitzer.de's id efter dets første ciffer - `94657`, eller `98878-T1` for et andet kamera på samme sted - og en fra Lufop under Lufops id. Begge kan sættes på sortlisten. |
| `road`, `roads` | Vejnumrene, "A8 / E52", og som liste. Tomt på en gade. |
| `from`, `to`, `place` | Hvor strækningen begynder og slutter, som TomTom navngiver stederne, og begge i ét stykke med vejen. |
| `length` | Strækningen i meter. |
| `delay`, `delay_minutes` | Hvad den koster: sekunder, som TomTom sender dem, og rundet op til hele minutter. Mangler, hvor TomTom ikke giver nogen - f.eks. på en spærret vej. På en rute den forsinkelse, der måles på ruten lige nu. |
| `speed`, `speed_unit` | På en rutes melding: hvor hurtigt trafikken bevæger sig gennem strækningen, i systemets hastighedsenhed: km/h, eller mph på et imperialt system. |
| `magnitude`, `magnitude_name` | Hvor slemt: `minor`, `moderate`, `major`, `indefinite` (en spærring) eller `unknown`, og ordet for det. |
| `probability` | `certain`, `probable`, `risk_of` eller `improbable`. |
| `created`, `created_at` | Hvornår TomTom først meldte det - eller, for en rutes melding, hvis opslag endnu ikke er kommet, hvornår denne post først så den: `2026-10-16 21:25:30` i lokal tid, og det samme som ISO 8601. |
| `ends_at` | Hvornår TomTom venter, at det slutter, ISO 8601, hvor det siger det. |
| `polyline` | Vejstrækningen, som en Google-kodet polyline. [TomTom-kortet](../card/) tegner den som et bånd langs vejen. |
| `end_latitude`, `end_longitude` | Den fjerne ende af strækningen; `latitude` og `longitude` er dens start. |
| `reports`, `last_report_at` | Hvor mange bilister der meldte det, og hvornår den seneste gjorde, på en melding fra fællesskabet. |
| `provider`, `providers` | Hvem der meldte det - `tomtom`, `blitzer` eller `lufop` - og hver kilde, der har det. |
| `speed_limit`, `confirmed_at`, `confirmations` | På et kamera fra blitzer.de: dets grænse i km/t, hvornår fællesskabet sidst bekræftede det, og hvor ofte. |
| `url` | Et link til meldingen. Fra blitzer.de: blitzer.de's kort med meldingen åbnet - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. Fra TomTom: TomToms ruteplanlægger centreret på strækningen og zoomet, så den passer - `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; planlæggeren har ingen side for en enkelt melding, så dette er dens sted, og meldingen vises dér, når planlæggerens trafikinfo er slået til. Intet sprog i det: planlæggeren vælger læserens. Intet på en melding fra Lufop. |
| `blitzer_key` | På en melding fra blitzer.de: blitzer.de's eget id for den, det, dens kortlinks nævner. |

Entitetens `icon` er typens eget - `mdi:car-multiple` for en kø, `mdi:excavator` for vejarbejde - og er det, kortet tegner i markøren og i starten af en post på listen.
