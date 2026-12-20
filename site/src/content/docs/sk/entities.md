---
title: "Vytvorené entity"
description: "Každý senzor, ktorý integrácia vytvára, zariadenie TomTom Všeobecné a každý atribút hlásenia."
---

Každý záznam vytvorí tieto entity. Senzory sú pomenované v jazyku vášho Home Assistant:

| Entita | Príklad ID | Popis |
|---|---|---|
| Senzor počtu: **Hlásenia** | `sensor.<entry>_reports` | Koľko hlásení záznam dodáva - najbližšie, obmedzené hodnotou **Počet hlásení**; `in_range` hovorí, koľko ich je celkovo. Jeho atribúty rozdeľujú počet podľa druhov, nesú `last_update` a `new` - počítané z tých istých dodaných hlásení, takže súhlasia s odznakom karty - a sú jediným miestom, kde sa dajú prečítať nastavenia záznamu a údaje živej trasy: `search_mode`, `new_minutes`, `distance_unit` a pri živej trase `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` a `route_changed`. `incident_details_ok` je false, kým je záznam bez Incident Details - u TomTom už žiadne nezostali alebo sa dosiahol denný limit - pozri [keď je kvóta vyčerpaná](../quota/#keď-je-kvóta-vyčerpaná). |
| Jedna entita `geo_location` na hlásenie | `geo_location.<entry>_road_closed_a8` | Vytvára sa a odstraňuje, ako sa hlásenia objavujú a miznú. Neexistuje pevná zásoba entít. Pomenovaná podľa druhu a cesty alebo miesta, kde sa úsek začína. |
| Číslo: **Nové po dobu** | `number.<entry>_new_for` | Koľko minút sa hlásenie počíta ako nové. To isté nastavenie ako vo formulári možností, umiestnené tam, kde je uvedený senzor, ktorý riadi. Jeho zmena je jediná, pri ktorej sa záznam **nevytvára** nanovo. |
| Tlačidlo: **Obnoviť** | `button.<entry>_refresh` | Načíta položku ihneď, bez ohľadu na jej interval. To isté ako akcia `tomtom.refresh`. |
| Diagnostický senzor: **Posledná aktualizácia** | `sensor.<entry>_last_updated` | Kedy položka naposledy načítala svoje hlásenia. |
| Senzory počtu: **Všetky radary**, **Nové radary** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Koľko z dodaných hlásení pochádza z blitzer.de alebo Lufop a koľko z nich bolo nahlásených v okne záznamu pre „nové“ - tie isté hlásenia, ktoré počíta **Hlásenia** a ktoré ukazuje karta, takže počet nových zodpovedá odznaku karty. Počet nových starne sám, raz za minútu, aj medzi dopytmi. Počet podľa zdroja (`blitzer`, `lufop`) a podľa druhu ako atribúty, `in_range` pre počet nad obmedzením a `sources_ok`: false, kým blitzer.de alebo Lufop neodpovedá, a po troch takých dopytoch ich hlásenia z počtu zmiznú, kým neodpovie. Radar, ktorý hlásia oba zdroje, sa počíta raz, pri oboch. |
| Len živá trasa: **Čas jazdy**, **Zdržanie v premávke**, **Dĺžka trasy** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Ako dlho trasa práve teraz trvá, koľko z toho je zdržanie a aká je dlhá - pozri [Trasa (štart/cieľ)](../route/). |
| Diagnostický senzor: **Požiadavky TomTom tento mesiac** | `sensor.<entry>_tomtom_requests_this_month` | Každá požiadavka, ktorú tento záznam poslal TomTom v tomto kalendárnom mesiaci, s počtom podľa API a súčtom za minulý mesiac ako atribútmi. S mesiacom začína od nuly. Vedľa neho jeden ďalší senzor na API, medzi nimi **blitzer.de tento mesiac**, keď je tento zdroj zapnutý. |
| Diagnostické senzory: **Incident Details tento mesiac**, **Routing tento mesiac**, **Geocoding tento mesiac**, **Dlaždice premávky tento mesiac** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | To isté, jeden na každé API, ktoré sa tomuto záznamu účtuje, každý voči vlastnej bezplatnej kvóte - dlaždice premávky sú tie, ktoré karta načítala, kým zobrazovala tento záznam. |

## TomTom Všeobecné

Záznam **⚙ TomTom Nastavenia** ([Nastavenie](../setup/#tomtom-nastavenia)) nesie zariadenie **TomTom Všeobecné** so súčtami inštalácie: všetky záznamy spolu a k tomu to, čo nepatrí žiadnemu, overenie kľúča a dlaždice premávky.

| Entita | Príklad ID | Popis |
|---|---|---|
| **Všetky požiadavky tento mesiac** | `sensor.tomtom_general_all_requests_this_month` | Každá požiadavka mesiaca, s počtom podľa API ako atribútmi. |
| Binárny senzor **Kvóta ohrozená** | `binary_sensor.tomtom_general_quota_at_risk` | Zapnutý, kým sa očakáva, že sa bezplatná kvóta niektorého API tento mesiac minie, kým TomTom hovorí, že je niektorá vyčerpaná, a kým je dosiahnutý denný limit Incident Details - pozri [Kvóta](../quota/). Ktoré API sú ohrozené a očakávaný počet každého API na konci mesiaca ako atribúty; `used_up` uvádza tie, ktoré TomTom odmieta, a `incident_details_day_limit` a `incident_details_day_limit_reached` nesú denný limit a to, či sa dnes dosiahol. |
| **Incident Details tento mesiac**, **Routing tento mesiac**, **Geocoding tento mesiac**, **Reverse Geocoding tento mesiac**, **Vyhľadávanie tento mesiac**, **Dlaždice premávky tento mesiac** a pri zapnutom zdroji **blitzer.de tento mesiac** a **Lufop dnes** | `sensor.tomtom_general_incident_details_this_month`, ... | Jeden na API - tých šesť, ktoré uvádza vlastný dashboard TomTom - každý nesie svoju bezplatnú kvótu ako `free_per_month`, vedľa nej `remaining` a `used_percent`. |

## Zariadenie záznamu

Každý záznam dostane vlastné **zariadenie**, pomenované podľa záznamu. Pole **model** zariadenia hovorí, ako záznam hľadá: `Radius`, `Tracker` alebo `Route`. Všetky entity záznamu vrátane značiek sú zoskupené pod jednou kartou tohto zariadenia.

Každé `last_update` je okamih, keď záznam naposledy *načítal* údaje, nie okamih, keď sa jeho údaje naposledy zmenili.

## Atribúty hlásenia

Entita `geo_location` každého hlásenia nesie:

| Atribút | Popis |
|---|---|
| `state` | Vzdialenosť v km (alebo míľach). Od stredového bodu oblasti, od sledovača alebo - na trase - cesta pozdĺž trasy od jej štartu po začiatok hlásenia, takže sa značky čítajú ako jazda: táto na km 3, tamtá na km 23. |
| `source` | `tomtom_<entry>`, zobrazovaný názov malými písmenami a v tvare slug. Umožňuje mapovej karte vybrať jeden záznam. |
| `area` | Zobrazovaný názov, ktorý ste záznamu dali. |
| `type` | Druh ako kľúč - pozri [Druhy hlásení](../kinds/). |
| `type_name` | To isté slovami, v jazyku **servera** z **Nastavenia → Systém → Všeobecné**: „Práce na ceste“ na slovenskom. |
| `summary` | Celé hlásenie v jednom čitateľnom riadku, takže karta vypíše jedno pole namiesto šiestich: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Druh, dĺžka úseku, minúty, ktoré stojí, kde je, a za pomlčkou znenie od TomTom. Objavia sa len údaje, ktoré TomTom poslal. |
| `description` | Vlastné znenie TomTom o tom, čo sa deje, v jazyku servera, ak ho v ňom má: v angličtine napríklad „Lane closed; Left lane closed; Carriageway reduced to one lane; Roadworks“. |
| `events` | To isté ako zoznam, každá položka s kódom udalosti TomTom `code`, jej `description` a jej `category`. |
| `id`, `short_id` | ID udalosti od TomTom a jeho koniec za poslednou pomlčkou - tvar, ktorý uvádzajú úseky živej trasy a pod ktorým sa entita vedie: časť pred ním označuje zdroj, z ktorého TomTom udalosť prevzal, a líši sa medzi regiónmi. Hlásenie z blitzer.de sa vedie pod ID blitzer.de za jeho úvodnou číslicou - `94657` alebo `98878-T1` pre druhý radar na tom istom mieste - a hlásenie z Lufop pod ID Lufop. Na čiernu listinu sa dá zapísať ktorékoľvek. |
| `road`, `roads` | Čísla ciest, „A8 / E52“, a ako zoznam. Na ulici prázdne. |
| `from`, `to`, `place` | Kde sa úsek začína a končí, ako to uvádza TomTom, a oboje v jednom celku s cestou. |
| `length` | Úsek v metroch. |
| `delay`, `delay_minutes` | Čo stojí: v sekundách, ako ich posiela TomTom, a zaokrúhlené nahor na celé minúty. Chýba, kde TomTom žiadne neuvádza - napríklad pri uzavretej ceste. Na trase zdržanie namerané na trase práve teraz. |
| `speed`, `speed_unit` | Pri hlásení trasy, ako rýchlo sa premávka úsekom hýbe, v jednotke rýchlosti systému: km/h alebo mph v imperiálnej sústave. |
| `magnitude`, `magnitude_name` | Aké je to zlé: `minor`, `moderate`, `major`, `indefinite` (uzávierka) alebo `unknown`, a slovo, ktoré k tomu patrí. |
| `probability` | `certain`, `probable`, `risk_of` alebo `improbable`. |
| `created`, `created_at` | Kedy to TomTom prvýkrát nahlásil - alebo pri hlásení trasy, na ktorého načítanie ešte neprišiel rad, kedy ho tento záznam prvýkrát videl: `2026-10-16 21:25:30` v miestnom čase a to isté ako ISO 8601. |
| `ends_at` | Kedy to má podľa TomTom skončiť, ISO 8601, ak to uvádza. |
| `polyline` | Úsek cesty ako polyline v kódovaní Google. [Karta TomTom](../card/) ho kreslí ako pás pozdĺž cesty. |
| `end_latitude`, `end_longitude` | Vzdialený koniec tohto úseku; `latitude` a `longitude` sú jeho začiatok. |
| `reports`, `last_report_at` | Koľko vodičov to nahlásilo a kedy naposledy, pri hlásení od komunity. |
| `provider`, `providers` | Kto to nahlásil - `tomtom`, `blitzer` alebo `lufop` - a každý zdroj, ktorý to uvádza. |
| `speed_limit`, `confirmed_at`, `confirmations` | Pri radare z blitzer.de: jeho rýchlostný limit v km/h, kedy ho komunita naposledy potvrdila a koľkokrát. |
| `url` | Odkaz na hlásenie. Z blitzer.de: mapa blitzer.de s otvoreným hlásením - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. Od TomTom: plánovač trás TomTom vycentrovaný na úsek a priblížený tak, aby sa doň zmestil - `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; plánovač nemá stránku pre jednotlivé hlásenie, takže toto je jeho miesto a hlásenie sa tam zobrazí, keď sú v plánovači zapnuté dopravné informácie. Nie je v ňom jazyk: plánovač vyberie jazyk čitateľa. Pri hlásení z Lufop žiadny. |
| `blitzer_key` | Pri hlásení z blitzer.de: vlastné ID blitzer.de, to, ktoré uvádzajú odkazy na jeho mapu. |

`icon` entity je ikona daného druhu - `mdi:car-multiple` pre zápchu, `mdi:excavator` pre práce na ceste - a karta ju kreslí v značke a na začiatku položky zoznamu.
