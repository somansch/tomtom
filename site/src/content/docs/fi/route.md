---
title: "Reitti"
description: "Reitti, jonka TomTom laskee uudelleen jokaisella haulla tämänhetkisen liikenteen mukaan: sen kentät, anturit ja hinta."
---

Reitti, jonka TomTom laskee lähdöstä, määränpäästä ja valinnaisista välipisteistä - ja laskee uudelleen jokaisella haulla, tämänhetkisen liikenteen mukaan: juuri nyt nopein tie, kuinka kauan se kestää, kuinka paljon siitä on viivettä ja ilmoitukset täsmälleen tuolta tieltä. Kumpikin pää on vyöhyke, piste kartalla tai osoite; osoite haetaan TomTomin geokooderilla ja näytetään sinulle, ennen kuin se hyväksytään.

## Kentät

| Kenttä | Kuvaus |
|---|---|
| **Luo myös paluumatka** | Toinen merkintä, määränpäästä lähtöön, laskettuna siihen suuntaan - moottoritiellä paluumatka on toinen ajorata, eikä ruuhka toisella ole ruuhka toisella. **Paluumatkan nimi** antaa sille nimen; vaikkapa ”Koti” ja ”Työ”. Tarjolla vain reittiä määritettäessä. |
| **Päivät, joina reitti pidetään ajan tasalla**, **Alkaen**, **Asti** | Milloin reittiä ylipäätään haetaan. Noiden tuntien ulkopuolella ei haeta mitään - ei reittiä eikä ilmoituksia - ennen kuin toiminto `tomtom.refresh` sitä pyytää. Kaikki päivät ja sama kellonaika kummassakin päässä tarkoittaa aina; keskiyön yli ulottuva jakso jatkuu seuraavaan päivään. Paluumatkalla on omat tuntinsa samassa lomakkeessa, koska se ajetaan toiseen aikaan päivästä. |
| **Hae ilmoitusten lisätiedot** | Kysytäänkö Incident Detailsilta uuden ilmoituksen loput tiedot: koko osuus, sen alku ja loppu, tienumerot, TomTomin sanamuoto ja sen ajat - yksi pyyntö viittä uutta ilmoitusta kohti. Oletuksena päällä. Pois päältä reitti ei maksa yhtään Incident Details -pyyntöä, ja sen ilmoitukset näyttävät sen, minkä reitti itse nimeää: lajin, paikan ja viiveen. |
| **Lisätietojen hakuväli minuutteina** | Kuinka usein lisätietoja kysytään, riippumatta siitä, kuinka usein reitti haetaan. Tyhjä - oletus - tarkoittaa jokaista hakua. Arvolla 30 uusi ilmoitus näkyy heti sellaisena kuin reitti sen nimeää, ja sen lisätiedot seuraavat puolen tunnin kuluessa: useita ilmoituksia yhdellä pyynnöllä, eikä yhtään ruuhkasta, joka on sillä välin jo purkautunut. |

Itse reitti harvennetaan muutamaan sataan pisteeseen ja tallennetaan merkintään, ja jokaisella haulla se korvataan tämänhetkisellä reitillä. Kun nopein tie vaihtuu toiseksi, merkintä laukaisee tapahtuman `tomtom_route_changed`.

## Mitä reitti lisää

Live-reitti tuo muutakin kuin ilmoituksensa:

- Kolme anturia lisää: **Matka-aika**, **Liikenteen viive** ja **Reitin pituus**, minuutteina ja kilometreinä, attribuutteinaan aika ilman liikennettä, kyseisen tunnin tyypillinen aika ja laskentahetki.
- **Viive** on matka-aika vähennettynä vapaan tien ajalla - mitä tiellä sitten onkin esteenä. TomTomin oma `trafficDelayInSeconds` laskee vain ruuhkat, ja ryömintävauhtia ohitettava tietyö maksaa minuutteja, joita se ei laske.
- [Kortilla](../card/): matka-aika suurena otsikon alla, sen alla oleva rivi, joka kertoo liikenteen osuuden vihreänä, keltaisena tai punaisena, ja reitin osuudet, joita liikenne hidastaa, väritettyinä viivaa pitkin.
- Itse ilmoitukset tulevat jokaisen reitin mukana ilman lisäpyyntöä: Routing API nimeää sen, minkä läpi reitti kulkee - ruuhkan, tietyön, sulun, onnettomuuden - reitin osuuksina, kukin TomTomin tunnuksella. Uusista kysytään Incident Detailsilta loput - TomTomin sanamuoto, tie, missä osuus alkaa ja päättyy, mistä ja mihin asti - viisi ilmoitusta yhdellä pyynnöllä, ja vastaus säilytetään, joten tunnin kestävä ruuhka haetaan kerran eikä jokaisella haulla. Kunnes lisätiedot on haettu, ilmoitus näyttää sen, mitä osuus kertoo. Lisätiedot haetaan vain ilmoituksille, jotka merkintä näyttää - pois kytketty tyyppi, kohdan **Ruuhka tästä viiveestä alkaen** alle jäävä ruuhka tai estolistalla oleva ilmoitus ei maksa yhtään - ja **Hae ilmoitusten lisätiedot** kytkee nämä haut pois tai harventaa niitä.

## Suositus työmatkalle

Yksi reitti sinne ja paluumatka, kummallakin omat tuntinsa - 06:00-09:00 arkisin matkalle töihin, 15:00-19:00 kotimatkalle - haettuna 15 minuutin välein. Noina tunteina jokainen haku on yksi Routing-pyyntö ja lisäksi yksi Incident Details -pyyntö viittä uutta ilmoitusta kohti; niiden ulkopuolella ei yhtään.
