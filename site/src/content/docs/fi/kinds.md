---
title: "Ilmoitustyypit"
description: "Kolmetoista tyyppiä, joihin TomTom luokittelee ilmoitukset, ja kahdeksan, jotka muut lähteet lisäävät."
---

TomTom luokittelee jokaisen ilmoituksen yhteen luokkaan. Sen kolmetoista luokkaa ja kunkin avain:

| Avain | Nimi |
|---|---|
| `jam` | Ruuhka |
| `lane_closed` | Kaista suljettu |
| `road_closed` | Tie suljettu |
| `road_works` | Tietyö |
| `accident` | Onnettomuus |
| `broken_down_vehicle` | Rikkoutunut ajoneuvo |
| `dangerous_conditions` | Vaaralliset olosuhteet |
| `fog` | Sumu |
| `rain` | Sade |
| `ice` | Jäinen tie |
| `wind` | Tuuli |
| `flooding` | Tulva |
| `unknown` | Tuntematon |

Avain on se, mikä attribuutissa `type` on ja minkä mukaan mallipohja ja tapahtumat suodattavat. Luokan lisäksi jokaisessa ilmoituksessa on TomTomin oma sanamuoto siitä - `description`, ”Lane closed; Left lane closed; Roadworks” - joka kertoo usein enemmän kuin luokka.

Kaikki TomTomin tyypit tulevat samoista pyynnöistä: vähempien tyyppien valitseminen ei säästä mitään, se vain jättää ne pois. Kahdeksan kamera-, valvonta- ja poliisitiedotetyyppiä tulevat muista lähteistä - kaikki kahdeksan blitzer.de:ltä, neljä niistä Lufopilta - ja pysyvät tyhjinä, kunnes lähde kytketään päälle; katso [Tietolähteet](../data-sources/).

| Avain | Nimi |
|---|---|
| `camera_fixed` | Kiinteä nopeusvalvontakamera - vain [blitzer.de:ltä ja Lufopilta](../data-sources/), omana osionaan listan alla, kytkin kullekin lähteelle |
| `camera_mobile` | Liikkuva nopeusvalvontakamera - vain [blitzer.de:ltä ja Lufopilta](../data-sources/), omana osionaan listan alla, kytkin kullekin lähteelle |
| `camera_trailer` | Nopeusvalvontakamera perävaunussa - vain [blitzer.de:ltä](../data-sources/) |
| `camera_redlight` | Punaisen valon valvontakamera - vain [blitzer.de:ltä ja Lufopilta](../data-sources/), omana osionaan listan alla, kytkin kullekin lähteelle |
| `camera_section` | Keskinopeusvalvonta - vain [blitzer.de:ltä ja Lufopilta](../data-sources/), omana osionaan listan alla, kytkin kullekin lähteelle |
| `check_distance` | Turvavälivalvonta - vain [blitzer.de:ltä](../data-sources/) |
| `check_police` | Poliisitarkastus - vain [blitzer.de:ltä](../data-sources/) |
| `police_report` | Poliisin tiedote - liikennekeskuksen tiedote, vain [blitzer.de:ltä](../data-sources/) |
