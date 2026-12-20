---
title: "Loodud olemid"
description: "Iga andur, mille sidumine loob, seade TomTom Üldine ja teate kõik atribuudid."
---

Iga kirje loob järgmised olemid. Andurite nimed on sinu Home Assistanti keeles:

| Olem | Näidis-ID | Kirjeldus |
|---|---|---|
| Loendusandur: **Teated** | `sensor.<entry>_reports` | Mitu teadet kirje annab – lähimad, piiratud väljaga **Teadete arv**; `in_range` ütleb, mitu neid üldse on. Selle atribuudid jagavad arvu liikide kaupa, sisaldavad väärtusi `last_update` ja `new` – loetud samade antud teadete põhjal, nii et need klapivad kaardi märgiga – ning on ainus koht, kust saab lugeda kirje seadeid ja reaalajas marsruudi näitajaid: `search_mode`, `new_minutes`, `distance_unit` ja reaalajas marsruudil `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` ja `route_changed`. `incident_details_ok` on false, kuni kirje peab hakkama saama ilma Incident Detailsita – TomTomis pole neid enam alles või on päevapiir täis –, vaata [kui kvoot on otsas](../quota/#kui-kvoot-on-otsas). |
| Üks `geo_location` olem iga teate kohta | `geo_location.<entry>_road_closed_a8` | Luuakse ja eemaldatakse vastavalt sellele, kuidas teated ilmuvad ja kaovad. Kindlat olemite hulka pole. Nimetatud liigi ja tee või lõigu alguskoha järgi. |
| Arv: **Uuena loeb** | `number.<entry>_new_for` | Mitu minutit teade uuena loeb. Sama seade mis valikute vormil, pandud sinna, kus on ka andur, mida see juhib. Selle muutmine on ainus muudatus, mis kirjet **ei** loo uuesti. |
| Nupp: **Värskenda** | `button.<entry>_refresh` | Pärib kirje andmed kohe, olenemata selle intervallist. Sama mis toiming `tomtom.refresh`. |
| Diagnostikaandur: **Viimati uuendatud** | `sensor.<entry>_last_updated` | Millal kirje viimati oma teateid päris. |
| Loendusandurid: **Kõik kiiruskaamerad**, **Uued kiiruskaamerad** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Mitu antud teadetest tuleb blitzer.de-st või Lufopist ja mitmest neist teatati kirje uudsuse ajavahemikus – samad teated, mida loeb **Teated** ja mida näitab kaart, nii et uute arv on kaardi märgi arv. Uute arv vananeb uuenduste vahel ise, kord minutis. Atribuutidena arv allika (`blitzer`, `lufop`) ja liigi kaupa, `in_range` piiri ületava hulga jaoks ja `sources_ok`: false, kuni blitzer.de või Lufop ei vasta, ja pärast kolme sellist uuendust on nende teated arvust väljas, kuni see jälle vastab. Kaamera, millest teatavad mõlemad allikad, loeb üks kord, mõlema all. |
| Ainult reaalajas marsruut: **Sõiduaeg**, **Liiklusviivitus**, **Marsruudi pikkus** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Kui kaua marsruut praegu võtab, kui palju sellest on viivitus ja kui pikk see on – vaata [Marsruut (start/sihtkoht)](../route/). |
| Diagnostikaandur: **TomTomi päringud sel kuul** | `sensor.<entry>_tomtom_requests_this_month` | Iga päring, mille see kirje sel kalendrikuul TomTomile saatis, atribuutidena arv API kaupa ja eelmise kuu kogusumma. Algab kuu alguses nullist. Selle kõrval veel üks andur iga API kohta, nende seas **blitzer.de sel kuul**, kui see allikas on sees. |
| Diagnostikaandurid: **Incident Details sel kuul**, **Routing sel kuul**, **Geocoding sel kuul**, **Voopaanid sel kuul** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Sama, üks iga API kohta, mida see kirje kulutab, igaüks oma tasuta kvoodi suhtes – voopaanid on need, mille kaart tõi, kui see seda kirjet näitas. |

## TomTom Üldine

Kirjel **⚙ TomTom Seaded** ([Seadistamine](../setup/#tomtom-seaded)) on seade **TomTom Üldine** paigalduse kogusummadega: kõik kirjed kokku ja lisaks see, mis ühelegi neist ei kuulu, võtme kontroll ja voopaanid.

| Olem | Näidis-ID | Kirjeldus |
|---|---|---|
| **Kõik päringud sel kuul** | `sensor.tomtom_general_all_requests_this_month` | Kuu iga päring, atribuutidena arv API kaupa. |
| Binaarandur **Kvoot ohus** | `binary_sensor.tomtom_general_quota_at_risk` | Sees, kui mõne API tasuta kvoot saab eeldatavasti sel kuul otsa, kui TomTom ütleb, et mõni on otsas, ja kui Incident Detailsi päevapiir on täis – vaata [Kvoot](../quota/). Atribuutidena, millised API-d on ohus ja iga API eeldatav arv kuu lõpuks; `used_up` loetleb need, millest TomTom keeldub, ning `incident_details_day_limit` ja `incident_details_day_limit_reached` kannavad päevapiiri ja seda, kas see on täna täis. |
| **Incident Details sel kuul**, **Routing sel kuul**, **Geocoding sel kuul**, **Reverse Geocoding sel kuul**, **Otsing sel kuul**, **Voopaanid sel kuul** ning sisse lülitatud allikaga **blitzer.de sel kuul** ja **Lufop täna** | `sensor.tomtom_general_incident_details_this_month`, ... | Üks iga API kohta – need kuus, mille loetleb TomTomi enda töölaud –, igaühel tasuta kvoot atribuudina `free_per_month` ning selle kõrval `remaining` ja `used_percent`. |

## Kirje seade

Iga kirje saab oma **seadme**, mis kannab kirje nime. Seadme väli **mudel** ütleb, kuidas see otsib: `Radius`, `Tracker` või `Route`. Kõik kirje olemid, märgid kaasa arvatud, koonduvad selle ühe seadme kaardi alla.

Iga `last_update` on hetk, mil kirje viimati andmeid *tõi*, mitte hetk, mil selle andmed viimati muutusid.

## Teate atribuudid

Iga teate `geo_location` olemil on:

| Atribuut | Kirjeldus |
|---|---|
| `state` | Kaugus kilomeetrites (või miilides). Ala keskpunktist, jälgijast või – marsruudil – tee mööda marsruuti selle algusest teate alguseni, nii et märgid loevad nagu sõit ise: see siin kilomeetril 3, too seal kilomeetril 23. |
| `source` | `tomtom_<entry>`, kuvatav nimi väiketähtedega ja slugiks muudetuna. Laseb maakaardi kaardil ühe kirje valida. |
| `area` | Kuvatav nimi, mille sellele kirjele andsid. |
| `type` | Liik võtmena – vaata [Teateliigid](../kinds/). |
| `type_name` | Sama sõnadega, jaotises **Seaded → Süsteem → Üldine** määratud **serveri** keeles: eestikeelses „Teetööd“. |
| `summary` | Kogu teade ühel loetaval real, nii et kaart näitab kuue välja asemel üht: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Liik, lõigu pikkus, minutid, mis see maksab, kus see on, ja pärast kriipsu TomTomi enda sõnastus. Näha on ainult arvud, mille TomTom saatis. |
| `description` | TomTomi enda sõnastus sellest, mis toimub, serveri keeles, kui see on tal olemas: „Sõidurada suletud; Vasak sõidurada suletud; Sõidutee ahendatud ühele rajale; Teetööd“. |
| `events` | Sama loendina, igaühel TomTomi sündmuse `code`, selle `description` ja `category`. |
| `id`, `short_id` | TomTomi teate ID ja selle lõpp pärast viimast sidekriipsu – kuju, mida nimetavad reaalajas marsruudi lõigud ja mille all olemit hoitakse: osa selle ees nimetab allikat, kust TomTom teate võttis, ja erineb piirkonniti. blitzer.de teadet hoitakse blitzer.de ID all pärast selle algusnumbrit – `94657` või `98878-T1` teise kaamera puhul samas kohas – ja Lufopi oma Lufopi ID all. Musta nimekirja sobib kumbki. |
| `road`, `roads` | Teenumbrid, „A8 / E52“, ja loendina. Tänaval tühi. |
| `from`, `to`, `place` | Kus lõik algab ja lõpeb, nii nagu TomTom neid nimetab, ja mõlemad koos teega ühes tükis. |
| `length` | Lõik meetrites. |
| `delay`, `delay_minutes` | Mida see maksab: sekundid, nagu TomTom need saadab, ja ülespoole täisminutiteks ümardatuna. Puudub, kui TomTom seda ei anna – näiteks suletud tee puhul. Marsruudil praegu marsruudil mõõdetud viivitus. |
| `speed`, `speed_unit` | Marsruudi teatel, kui kiiresti liiklus lõiku läbib, süsteemi kiirusühikus: km/h või inglise mõõdustikuga süsteemis mph. |
| `magnitude`, `magnitude_name` | Kui hull see on: `minor`, `moderate`, `major`, `indefinite` (sulgemine) või `unknown`, ja selle kohta käiv sõna. |
| `probability` | `certain`, `probable`, `risk_of` või `improbable`. |
| `created`, `created_at` | Millal TomTom sellest esimest korda teatas – või marsruudi teate puhul, mille päringu kord pole veel kätte jõudnud, millal see kirje seda esimest korda nägi: `2026-10-16 21:25:30` kohalikus ajas ja sama ISO 8601 kujul. |
| `ends_at` | Millal TomTom eeldab selle lõppu, ISO 8601, kui ta seda ütleb. |
| `polyline` | Teelõik Google'i kodeeringus polüliinina. [TomTomi kaart](../card/) joonistab selle ribana piki teed. |
| `end_latitude`, `end_longitude` | Selle lõigu kaugem ots; `latitude` ja `longitude` on selle algus. |
| `reports`, `last_report_at` | Kogukonna teatel, mitu juhti sellest teatas ja millal viimane seda tegi. |
| `provider`, `providers` | Kes sellest teatas – `tomtom`, `blitzer` või `lufop` – ja iga allikas, kelle loendis see on. |
| `speed_limit`, `confirmed_at`, `confirmations` | blitzer.de kaameral: selle piirang km/h, millal kogukond seda viimati kinnitas ja kui tihti. |
| `url` | Link teatele. blitzer.de teatel: blitzer.de maakaart avatud teatega – `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. TomTomi teatel: TomTomi marsruudiplaneerija, tsentreeritud lõigule ja suumitud selle järgi – `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; planeerijal pole üksiku teate jaoks lehte, seega on see selle koht ja teade on seal näha, kui planeerija liiklusinfo on sees. Keelt selles pole: planeerija valib lugeja oma. Lufopi teatel seda pole. |
| `blitzer_key` | blitzer.de teatel: blitzer.de enda ID selle jaoks, see, mida nimetavad tema maakaardi lingid. |

Olemi `icon` on liigi oma – `mdi:car-multiple` ummikul, `mdi:excavator` teetöödel – ja just selle joonistab kaart märgile ja loendi kirje algusesse.
