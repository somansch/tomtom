---
title: "Vytvořené entity"
description: "Každý senzor, který integrace vytváří, zařízení TomTom Obecné a každý atribut hlášení."
---

Každý záznam vytvoří tyto entity. Senzory jsou pojmenované v jazyce vašeho Home Assistantu:

| Entita | Příklad ID | Popis |
|---|---|---|
| Senzor počtu: **Hlášení** | `sensor.<entry>_reports` | Kolik hlášení záznam dodává – nejbližší, omezené podle **Počet hlášení**; `in_range` říká, kolik jich je celkem. Jeho atributy rozdělují počet podle druhu, nesou `last_update` a `new` – počítané nad stejnými dodanými hlášeními, takže souhlasí s odznakem karty – a jsou jediným místem, kde lze přečíst nastavení záznamu a údaje živé trasy: `search_mode`, `new_minutes`, `distance_unit` a u živé trasy `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` a `route_changed`. `incident_details_ok` je false, dokud je záznam bez Incident Details – u TomTomu žádné nezbývají, nebo byl dosažen denní limit – viz [když je kvóta vyčerpána](../quota/#když-je-kvóta-vyčerpána). |
| Jedna entita `geo_location` na hlášení | `geo_location.<entry>_road_closed_a8` | Vytváří se a odstraňuje podle toho, jak se hlášení objevují a mizí. Žádná pevná zásoba entit neexistuje. Pojmenovaná podle druhu a silnice, nebo podle místa, kde úsek začíná. |
| Číslo: **Nové po dobu** | `number.<entry>_new_for` | Kolik minut hlášení platí za nové. Totéž nastavení jako ve formuláři voleb, umístěné tam, kde je uveden senzor, který řídí. Je to jediná změna, která záznam **nevytváří** znovu. |
| Tlačítko: **Obnovit** | `button.<entry>_refresh` | Načte položku ihned, bez ohledu na její interval. Totéž jako akce `tomtom.refresh`. |
| Diagnostický senzor: **Naposledy aktualizováno** | `sensor.<entry>_last_updated` | Kdy položka naposledy načetla svá hlášení. |
| Senzory počtu: **Všechny radary**, **Nové radary** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Kolik z dodaných hlášení pochází z blitzer.de nebo Lufopu a kolik z nich bylo nahlášeno v okně, po které u záznamu platí za nová – tatáž hlášení, která počítá **Hlášení** a ukazuje karta, takže počet nových je odznak karty. Počet nových stárne sám, jednou za minutu, i mezi dotazy. Počet podle zdroje (`blitzer`, `lufop`) a podle druhu jako atributy, `in_range` pro počet nad limit a `sources_ok`: false, dokud blitzer.de nebo Lufop neodpovídá, a po třech takových dotazech jeho hlášení z počtu zmizí, dokud zase neodpoví. Radar, který hlásí oba zdroje, se počítá jednou, pod oběma. |
| Jen živá trasa: **Doba jízdy**, **Zdržení provozem**, **Délka trasy** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Jak dlouho trasa právě teď trvá, kolik z toho je zdržení a jak je dlouhá – viz [Trasa (start/cíl)](../route/). |
| Diagnostický senzor: **Požadavky TomTom tento měsíc** | `sensor.<entry>_tomtom_requests_this_month` | Každý požadavek, který tento záznam v tomto kalendářním měsíci poslal TomTomu, s počtem podle API a součtem minulého měsíce jako atributy. S novým měsícem začíná od nuly. Vedle něj jeden další senzor na API, mezi nimi **blitzer.de tento měsíc**, jakmile je tento zdroj zapnutý. |
| Diagnostické senzory: **Incident Details tento měsíc**, **Routing tento měsíc**, **Geocoding tento měsíc**, **Dlaždice plynulosti tento měsíc** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Totéž, jeden na každé API, které se tomuto záznamu počítá, každý vůči vlastní bezplatné kvótě – u dlaždic plynulosti ty, které karta načetla, když ukazovala tento záznam. |

## TomTom Obecné

Záznam **⚙ TomTom Nastavení** ([Nastavení](../setup/#tomtom-nastavení)) nese zařízení **TomTom Obecné** se součty instalace: všechny záznamy dohromady plus to, co nepatří žádnému, ověření klíče a dlaždice plynulosti.

| Entita | Příklad ID | Popis |
|---|---|---|
| **Všechny požadavky tento měsíc** | `sensor.tomtom_general_all_requests_this_month` | Každý požadavek měsíce, s počtem podle API jako atributy. |
| Binární senzor **Kvóta ohrožena** | `binary_sensor.tomtom_general_quota_at_risk` | Zapnutý, dokud se čeká, že bezplatná kvóta některého API tento měsíc dojde, dokud TomTom říká, že je některá vyčerpána, a dokud je dosažen denní limit Incident Details – viz [Kvóta](../quota/). Která API jsou ohrožena a očekávaný počet každého API do konce měsíce jako atributy; `used_up` vypisuje ta, která TomTom odmítá, a `incident_details_day_limit` a `incident_details_day_limit_reached` nesou denní limit a to, zda ho dnešek dosáhl. |
| **Incident Details tento měsíc**, **Routing tento měsíc**, **Geocoding tento měsíc**, **Reverse Geocoding tento měsíc**, **Vyhledávání tento měsíc**, **Dlaždice plynulosti tento měsíc** a se zapnutým zdrojem **blitzer.de tento měsíc** a **Lufop dnes** | `sensor.tomtom_general_incident_details_this_month`, ... | Jeden na API – šest, která uvádí i dashboard samotného TomTomu – každý s bezplatnou kvótou jako `free_per_month` a vedle ní `remaining` a `used_percent`. |

## Zařízení záznamu

Každý záznam dostane vlastní **zařízení**, pojmenované po něm. Pole **model** zařízení říká, jak hledá: `Radius`, `Tracker` nebo `Route`. Všechny entity záznamu, včetně značek, jsou seskupené pod touto jednou kartou zařízení.

Každé `last_update` je okamžik, kdy záznam naposledy *načítal*, ne okamžik, kdy se jeho data naposledy změnila.

## Atributy hlášení

Entita `geo_location` každého hlášení nese:

| Atribut | Popis |
|---|---|
| `state` | Vzdálenost v km (nebo mílích). Od středového bodu oblasti, od sledovače, nebo – na trase – cesta po trase od jejího startu k místu, kde hlášení začíná, takže se značky čtou jako jízda: tato na km 3, tamta na km 23. |
| `source` | `tomtom_<entry>`, zobrazovaný název malými písmeny a převedený na slug. Umožňuje mapové kartě vybrat jeden záznam. |
| `area` | Zobrazovaný název, který jste tomuto záznamu dali. |
| `type` | Druh jako klíč – viz [Druhy hlášení](../kinds/). |
| `type_name` | Totéž slovy, v jazyce **serveru** pod **Nastavení → Systém → Obecné**: na českém „Práce na silnici“. |
| `summary` | Celé hlášení v jednom čitelném řádku, takže karta vypíše jedno pole místo šesti: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Druh, délka úseku, minuty, které stojí, kde to je, a za pomlčkou vlastní znění od TomTomu. Objeví se jen údaje, které TomTom poslal. |
| `description` | Vlastní popis dění od TomTomu, v jazyce serveru, pokud ho v něm má: „Lane closed; Left lane closed; Carriageway reduced to one lane; Roadworks“. |
| `events` | Totéž jako seznam, každá položka s `code` události TomTomu, jejím `description` a její `category`. |
| `id`, `short_id` | ID události u TomTomu a jeho konec za poslední pomlčkou – podoba, kterou uvádějí úseky živé trasy a pod kterou je entita vedena: část před ní jmenuje zdroj, ze kterého TomTom událost převzal, a liší se podle regionu. Hlášení z blitzer.de je vedeno pod ID z blitzer.de za jeho úvodní číslicí – `94657`, nebo `98878-T1` u druhého radaru na jednom místě – a hlášení z Lufopu pod ID Lufopu. Na černou listinu lze zadat kterékoli. |
| `road`, `roads` | Čísla silnic, „A8 / E52“, a jako seznam. U ulice prázdné. |
| `from`, `to`, `place` | Kde úsek začíná a končí, jak to pojmenovává TomTom, a obojí v jednom celku se silnicí. |
| `length` | Úsek v metrech. |
| `delay`, `delay_minutes` | Kolik to stojí: sekundy, jak je posílá TomTom, a zaokrouhleno nahoru na celé minuty. Chybí tam, kde TomTom žádné neuvádí – například u uzavírky. Na trase zdržení změřené na trase právě teď. |
| `speed`, `speed_unit` | U hlášení na trase, jak rychle se provoz úsekem pohybuje, v jednotce rychlosti systému: km/h, nebo mph v imperiálním systému. |
| `magnitude`, `magnitude_name` | Jak je to zlé: `minor`, `moderate`, `major`, `indefinite` (uzavírka) nebo `unknown`, a slovo pro to. |
| `probability` | `certain`, `probable`, `risk_of` nebo `improbable`. |
| `created`, `created_at` | Kdy to TomTom poprvé nahlásil – nebo u hlášení trasy, jehož podrobnosti se ještě nenačetly, kdy ho tento záznam poprvé viděl: `2026-10-16 21:25:30` v místním čase, a totéž jako ISO 8601. |
| `ends_at` | Kdy TomTom čeká konec, ISO 8601, pokud to uvádí. |
| `polyline` | Úsek silnice jako polyline v kódování Google. [Karta TomTom](../card/) ho kreslí jako pás podél silnice. |
| `end_latitude`, `end_longitude` | Vzdálený konec toho úseku; `latitude` a `longitude` jsou jeho začátek. |
| `reports`, `last_report_at` | Kolik řidičů to nahlásilo a kdy poslední z nich, u hlášení komunity. |
| `provider`, `providers` | Kdo to nahlásil – `tomtom`, `blitzer` nebo `lufop` – a každý zdroj, který to uvádí. |
| `speed_limit`, `confirmed_at`, `confirmations` | U radaru z blitzer.de: jeho limit v km/h, kdy ho komunita naposledy potvrdila a kolikrát. |
| `url` | Odkaz na hlášení. Z blitzer.de: mapa blitzer.de s otevřeným hlášením – `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. Od TomTomu: plánovač tras TomTomu vystředěný na úsek a přiblížený tak, aby se vešel – `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; plánovač nemá stránku pro jednotlivé hlášení, takže jde o jeho místo a hlášení se tam ukáže, když jsou v plánovači zapnuté dopravní informace. Jazyk v odkazu není: plánovač zvolí jazyk čtenáře. U hlášení z Lufopu chybí. |
| `blitzer_key` | U hlášení z blitzer.de: vlastní ID blitzer.de, které uvádějí odkazy na jeho mapu. |

`icon` entity je ikona jejího druhu – `mdi:car-multiple` pro zácpu, `mdi:excavator` pro práce na silnici – a právě tu karta kreslí ve značce a na začátku položky seznamu.
