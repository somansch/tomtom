---
title: "Luodut entiteetit"
description: "Jokainen integraation luoma anturi, laite TomTom Yleiset ja ilmoituksen jokainen attribuutti."
---

Jokainen merkintä tuottaa nämä entiteetit. Anturit nimetään Home Assistantisi kielellä:

| Entiteetti | Esimerkkitunnus | Kuvaus |
|---|---|---|
| Määräanturi: **Ilmoitukset** | `sensor.<entry>_reports` | Kuinka monta ilmoitusta merkintä toimittaa - lähimmät, enintään kohdan **Ilmoitusten määrä** verran; `in_range` kertoo, kuinka monta niitä on kaikkiaan. Sen attribuutit erittelevät määrän tyypeittäin, sisältävät tiedot `last_update` ja `new` - laskettuna samoista toimitetuista ilmoituksista, joten ne täsmäävät kortin merkin kanssa - ja ovat ainoa paikka, josta merkinnän asetukset ja live-reitin luvut voi lukea: `search_mode`, `new_minutes`, `distance_unit` ja live-reitillä `travel_time_minutes`, `traffic_delay_minutes`, `route_distance_km` ja `route_changed`. `incident_details_ok` on false, kun merkintä on ilman Incident Detailsia - TomTomilla ei ole niitä jäljellä tai päivän raja on saavutettu - katso [kun kiintiö on käytetty](../quota/#kun-kiintiö-on-käytetty). |
| Yksi `geo_location`-entiteetti ilmoitusta kohti | `geo_location.<entry>_road_closed_a8` | Luodaan ja poistetaan sitä mukaa kuin ilmoituksia ilmestyy ja katoaa. Kiinteää entiteettijoukkoa ei ole. Nimetään tyypin ja tien tai osuuden alkupaikan mukaan. |
| Numero: **Uutena** | `number.<entry>_new_for` | Kuinka monta minuuttia ilmoitus lasketaan uudeksi. Sama asetus kuin asetuslomakkeessa, sijoitettuna sinne, missä sen ohjaama anturi on. Sen muuttaminen on ainoa muutos, joka **ei** rakenna merkintää uudelleen. |
| Painike: **Päivitä** | `button.<entry>_refresh` | Hakee merkinnän tiedot heti sen aikavälistä riippumatta. Sama kuin toiminto `tomtom.refresh`. |
| Diagnostiikka-anturi: **Viimeksi päivitetty** | `sensor.<entry>_last_updated` | Milloin merkintä viimeksi haki ilmoituksensa. |
| Määräanturit: **Kaikki nopeuskamerat**, **Uudet nopeuskamerat** | `sensor.<entry>_all_speed_cameras`, `sensor.<entry>_new_speed_cameras` | Kuinka moni toimitetuista ilmoituksista tulee blitzer.de:ltä tai Lufopilta, ja kuinka moni niistä ilmoitettiin merkinnän ”uusi”-aikaikkunan sisällä - samat ilmoitukset, jotka **Ilmoitukset** laskee ja kortti näyttää, joten uusien määrä on kortin merkki. Uusien määrä vanhenee itsestään, kerran minuutissa, hakujen välillä. Attribuutteina määrä lähteittäin (`blitzer`, `lufop`) ja tyypeittäin, `in_range` enimmäismäärän ylittävälle luvulle sekä `sources_ok`: false, kun blitzer.de tai Lufop ei vastaa, ja kolmen tällaisen haun jälkeen niiden ilmoitukset puuttuvat määrästä, kunnes ne taas vastaavat. Kamera, jonka molemmat lähteet ilmoittavat, lasketaan kerran, molempien kohdalla. |
| Vain live-reitti: **Matka-aika**, **Liikenteen viive**, **Reitin pituus** | `sensor.<entry>_travel_time`, `..._traffic_delay`, `..._route_length` | Kuinka kauan reitti kestää juuri nyt, kuinka paljon siitä on viivettä ja kuinka pitkä se on - katso [Reitti (lähtö/määränpää)](../route/). |
| Diagnostiikka-anturi: **TomTom-pyynnöt tässä kuussa** | `sensor.<entry>_tomtom_requests_this_month` | Jokainen pyyntö, jonka tämä merkintä on lähettänyt TomTomille tässä kalenterikuussa, attribuutteina määrä API:a kohti ja viime kuun kokonaismäärä. Alkaa kuun vaihtuessa nollasta. Sen rinnalla on yksi anturi lisää kutakin API:a kohti, niiden joukossa **blitzer.de tässä kuussa**, kun lähde on päällä. |
| Diagnostiikka-anturit: **Incident Details tässä kuussa**, **Routing tässä kuussa**, **Geocoding tässä kuussa**, **Virtaruudut tässä kuussa** | `sensor.<entry>_incident_details_this_month`, `..._routing_this_month`, `..._geocoding_this_month`, `..._flow_tiles_this_month` | Sama, yksi kutakin tämän merkinnän kuormittamaa API:a kohti, kukin omaa ilmaista kiintiötään vasten - virtaruudut ovat ne, jotka kortti haki näyttäessään tätä merkintää. |

## TomTom Yleiset

Merkinnässä **⚙ TomTom Asetukset** ([Määritys](../setup/#tomtom-asetukset)) on laite **TomTom Yleiset**, jossa ovat asennuksen kokonaismäärät: kaikki merkinnät yhteensä sekä se, mikä ei kuulu millekään, eli avaimen tarkistus ja virtaruudut.

| Entiteetti | Esimerkkitunnus | Kuvaus |
|---|---|---|
| **Kaikki pyynnöt tässä kuussa** | `sensor.tomtom_general_all_requests_this_month` | Kuukauden jokainen pyyntö, attribuutteina määrä API:a kohti. |
| Binäärianturi **Kiintiö vaarassa** | `binary_sensor.tomtom_general_quota_at_risk` | Päällä, kun jonkin API:n ilmaisen kiintiön odotetaan loppuvan tässä kuussa, kun TomTom sanoo sellaisen olevan käytetty ja kun Incident Detailsin päiväraja on saavutettu - katso [Kiintiö](../quota/). Attribuutteina vaarassa olevat API:t ja jokaisen API:n odotettu määrä kuun lopussa; `used_up` luettelee ne, jotka TomTom hylkää, ja `incident_details_day_limit` ja `incident_details_day_limit_reached` kertovat päivän rajan ja sen, onko se tänään saavutettu. |
| **Incident Details tässä kuussa**, **Routing tässä kuussa**, **Geocoding tässä kuussa**, **Reverse Geocoding tässä kuussa**, **Search tässä kuussa**, **Virtaruudut tässä kuussa** ja lähteen ollessa päällä **blitzer.de tässä kuussa** ja **Lufop tänään** | `sensor.tomtom_general_incident_details_this_month`, ... | Yksi API:a kohti - ne kuusi, jotka TomTomin oma hallintapaneeli luettelee - kussakin sen ilmainen kiintiö attribuuttina `free_per_month` ja sen vieressä `remaining` ja `used_percent`. |

## Merkinnän laite

Jokainen merkintä saa oman **laitteen**, joka nimetään merkinnän mukaan. Laitteen kenttä **malli** kertoo hakutavan: `Radius`, `Tracker` tai `Route`. Kaikki merkinnän entiteetit, karttamerkit mukaan lukien, ryhmittyvät tuon yhden laitekortin alle.

Jokainen `last_update` on hetki, jolloin merkintä viimeksi *haettiin*, ei hetki, jolloin sen tiedot viimeksi muuttuivat.

## Ilmoituksen attribuutit

Kunkin ilmoituksen `geo_location`-entiteetissä on:

| Attribuutti | Kuvaus |
|---|---|
| `state` | Etäisyys kilometreinä (tai maileina). Alueen keskipisteestä, seuraimesta tai - reitillä - matka reittiä pitkin sen alusta ilmoituksen alkukohtaan, joten merkit luetaan kuin matka: tämä kohdassa km 3, tuo kohdassa km 23. |
| `source` | `tomtom_<entry>`, näyttönimi pienillä kirjaimilla ja tunnukseksi muunnettuna. Sen avulla karttakortti voi valita yhden merkinnän. |
| `area` | Tälle merkinnälle antamasi näyttönimi. |
| `type` | Tyyppi avaimena - katso [Ilmoitustyypit](../kinds/). |
| `type_name` | Sama sanoina, **palvelimen** kielellä, joka on kohdassa **Asetukset → Järjestelmä → Yleiset**: suomenkielisellä ”Tietyö”. |
| `summary` | Koko ilmoitus yhtenä luettavana rivinä, jotta kortti tulostaa yhden kentän kuuden sijaan: `Traffic jam · 1.2 km · +4 min · A9 · Nuremberg → Munich — Stationary traffic`. Tyyppi, osuuden pituus, sen viemät minuutit, paikka ja sitten ajatusviivan jälkeen TomTomin oma sanamuoto. Vain TomTomin lähettämät luvut näkyvät. |
| `description` | TomTomin oma sanamuoto siitä, mitä on meneillään, palvelimen kielellä, jos se on saatavilla: ”Lane closed; Left lane closed; Carriageway reduced to one lane; Roadworks”. |
| `events` | Sama luettelona, kussakin TomTomin tapahtumakoodi `code`, sen `description` ja sen `category`. |
| `id`, `short_id` | TomTomin tunnus tapahtumalle ja sen viimeisen viivan jälkeinen loppuosa - muoto, jota live-reitin osuudet käyttävät ja jolla entiteetti on kirjattu: sitä edeltävä osa nimeää lähteen, josta TomTom tapahtuman sai, ja vaihtelee alueittain. blitzer.de:n ilmoitus kirjataan blitzer.de:n tunnuksella ilman sen alkunumeroa - `94657`, tai `98878-T1` saman paikan toiselle kameralle - ja Lufopin ilmoitus Lufopin tunnuksella. Kumpikin kelpaa estolistaan. |
| `road`, `roads` | Tienumerot, ”A8 / E52”, ja sama luettelona. Kadulla tyhjä. |
| `from`, `to`, `place` | Missä osuus alkaa ja päättyy TomTomin nimeäminä, ja molemmat yhdessä tien kanssa. |
| `length` | Osuuden pituus metreinä. |
| `delay`, `delay_minutes` | Kuinka paljon aikaa se vie: sekunteina TomTomin lähettämänä ja täysiksi minuuteiksi ylöspäin pyöristettynä. Puuttuu, kun TomTom ei anna sitä - esimerkiksi tiesulussa. Reitillä tällä hetkellä reitiltä mitattu viive. |
| `speed`, `speed_unit` | Reitin ilmoituksessa se, kuinka nopeasti liikenne kulkee osuuden läpi, järjestelmän nopeusyksikössä: km/h tai brittiläisessä yksikköjärjestelmässä mph. |
| `magnitude`, `magnitude_name` | Kuinka paha: `minor`, `moderate`, `major`, `indefinite` (sulku) tai `unknown`, ja sitä vastaava sana. |
| `probability` | `certain`, `probable`, `risk_of` tai `improbable`. |
| `created`, `created_at` | Milloin TomTom ilmoitti sen ensimmäisen kerran - tai reitin ilmoituksella, jonka lisätietoja ei ole vielä haettu, milloin tämä merkintä näki sen ensimmäisen kerran: `2026-10-16 21:25:30` paikallista aikaa, ja sama ISO 8601 -muodossa. |
| `ends_at` | Milloin TomTom odottaa sen päättyvän, ISO 8601, jos se kertoo sen. |
| `polyline` | Tieosuus Googlen tavalla koodattuna murtoviivana (polyline). [TomTom-kortti](../card/) piirtää sen nauhana tien varrelle. |
| `end_latitude`, `end_longitude` | Tuon osuuden loppupää; `latitude` ja `longitude` ovat sen alku. |
| `reports`, `last_report_at` | Kuinka moni kuljettaja ilmoitti sen ja milloin viimeinen, yhteisön ilmoituksessa. |
| `provider`, `providers` | Kuka sen ilmoitti - `tomtom`, `blitzer` tai `lufop` - ja jokainen lähde, joka sen luettelee. |
| `speed_limit`, `confirmed_at`, `confirmations` | blitzer.de:n kamerassa: sen rajoitus yksikössä km/h, milloin yhteisö viimeksi vahvisti sen ja kuinka usein. |
| `url` | Linkki ilmoitukseen. blitzer.de:ltä: blitzer.de:n kartta ilmoitus avattuna - `https://www.blitzer.de/karte/?poi=0e06068d-87c3-517a-aed2-92c57079e431`. TomTomilta: TomTomin reittisuunnittelija osuuteen keskitettynä ja siihen sopivaksi zoomattuna - `https://plan.tomtom.com/?p=52.51596,13.28582,12z`; suunnittelijassa ei ole sivua yksittäiselle ilmoitukselle, joten tämä on sen paikka, ja ilmoitus näkyy siellä, kun suunnittelijan liikennetiedot ovat päällä. Siinä ei ole kieltä: suunnittelija valitsee lukijan kielen. Lufopin ilmoituksella sitä ei ole. |
| `blitzer_key` | blitzer.de:n ilmoituksessa: blitzer.de:n oma tunnus sille, se, jota sen karttalinkit käyttävät. |

Entiteetin `icon` on tyypin oma - `mdi:car-multiple` ruuhkalle, `mdi:excavator` tietyölle - ja sen kortti piirtää merkkiin ja listan kohteen alkuun.
