---
title: "Yleiskatsaus"
description: "Mitä TomTom-integraatio tekee Home Assistantille, kenelle se on ja miten pääset nopeasti alkuun."
---

Sen selvittäminen, mitä tiellä on edessä, tarkoittaa yleensä puhelinsovelluksen avaamista. Tämä integraatio tuo TomTomin liikenneilmoitukset Home Assistantiin: ruuhkat, suljetut tiet ja kaistat, tietyöt, onnettomuudet, rikkoutuneet ajoneuvot ja tiesään - ja työmatkalle sen, kuinka kauan matka juuri nyt kestää. Ne voivat olla kojelaudallasi, syöttää jo käyttämiäsi ilmoituskanavia ja vastata kysymykseen ”mitä tiellä on juuri nyt” ilman, että sinun tarvitsee etsiä sitä.

Määrität alueen tai reitin. Alue on keskipiste ja säde. Reitin TomTom laskee lähdöstä ja määränpäästä - uudelleen jokaisella haulla, tämänhetkisen liikenteen mukaan. Se, mitä TomTom siellä ilmoittaa, saapuu `geo_location`-entiteetteinä. Ne toimivat suoraan Home Assistantin [karttakortilla](https://www.home-assistant.io/dashboards/map/), ja kussakin on sen etäisyys, tie, sen kattama osuus ja se, mitä se todella on.

Kaikki tulee TomTomin omista API:ista yhdellä ilmaisella avaimella: Traffic Incident Details alueen ilmoituksiin, Routing API live-reittiin ja sen ilmoituksiin, Search API osoitteisiin, joilla reitti määritetään, ja Traffic Flow -ruudut, jotka kortti asettaa karttansa päälle.

![TomTom-kortti kolmessa muodossaan reitillä Mariettasta Atlantan keskustaan: pysty- ja vaakamuoto, joissa ovat matka-aika, liikenteen viive, liikennevirta kartalla ja reitin varrella, matkan onnettomuus ja ruuhkat, tyyppipalkki ja Google Maps -painike, sekä yksirivinen minimimuoto](../../../assets/docs/tomtom-card-overview.png)

Tyypillisiä syitä käyttää sitä:

- **Saa tieto heti, kun jotain uutta ilmestyy.** Push-ilmoitus, puhuttu kuulutus tai mitä jo käytätkin. Mukana tuleva [mallipohja](blueprint/) hoitaa sen ilman YAMLia.
- **Kysy, mitä tiellä on, ennen kuin lähdet.** Yksi viesti, joka luettelee kaiken parhaillaan ilmoitetun - määrättyyn aikaan, kun lähdet kotoa, tai pyynnöstä.
- **Tiedä, kuinka kauan matka juuri nyt kestää.** Reitti lähdöstä määränpäähän lasketaan jokaisella haulla tämänhetkisen liikenteen mukaan: juuri nyt nopein tie, sen viemät minuutit ja se, kuinka moni niistä on viivettä, antureina ja kortilla - ja ilmoitukset täsmälleen tuolta tieltä. Katso [Reitti](route/).
- **Laita se kojelaudalle.** [TomTom-kortti](card/) tulee integraation mukana: merkinnän ilmoitukset listana, lähin ensin, yläpuolella kartta, kunkin ilmoituksen kattama tieosuus piirrettynä sen symbolin alle ja matka-aika suurena otsikon alla. Mitään ei tarvitse ladata eikä resurssia rekisteröidä.
- **Näe, miten liikenne virtaa.** Kortin kartta asettaa TomTomin liikennevirran teiden päälle, haettuna näkyvissä olevalle näkymälle, kun katsot - joten seurattu työmatka näyttää ruuhkan muodostuvan, ennen kuin siitä ilmoitetaan. Katso [Liikennevirta](card-traffic/).
- **Näe se kartalla**, symboli kullekin ilmoitustyypille, yhdessä karttalähteessä merkintää kohti.
- **Seuraa työmatkaa ympyrän sijaan.** Anna TomTomin laskea reitti, niin haku kulkee sitä pitkin.
- **Tulosta ilmoitus yhdellä rivillä.** Jokaisessa entiteetissä on valmis `summary`, joten kortti tai viesti käyttää yhtä kenttää kuuden sijaan.

TomTom luokittelee jokaisen ilmoituksen yhteen kolmestatoista tyypistä: ruuhka, kaista suljettu, tie suljettu, tietyö, onnettomuus, rikkoutunut ajoneuvo, vaaralliset olosuhteet, sumu, sade, jäinen tie, tuuli, tulva - ja se, mitä se ei osaa nimetä. Kukin on merkinnän kytkin, joten yksi merkintä voi ilmoittaa vain sulut ja onnettomuudet ja toinen kaiken; katso [Ilmoitustyypit](kinds/).

Yksi asia lisää on vain kortilla, ei entiteetissä: [liikennevirta](card-traffic/), tiet väritettyinä sen mukaan, miten liikenne niillä kulkee, haettuna näkyvissä olevalle kartan osalle vain, kun joku katsoo sitä.

## Pika-aloitus

1. **Asenna** [Marketplacen (HACS)](installation/#marketplace-hacs) kautta tai [käsin](installation/#käsin).
2. Hanki ilmainen TomTom-API-avain - ensimmäisen merkinnän määritys kertoo miten, ja se vie minuutin: rekisteröidy osoitteessa [developer.tomtom.com](https://developer.tomtom.com/), ja avain odottaa hallintapaneelissa. Ei maksutapaa.
3. Siirry kohtaan **Asetukset → Laitteet & palvelut → Lisää integraatio** ja hae ”TomTom”. Liitä avain, aseta oletukset, joista jokainen uusi reitti alkaa - tai jätä ne ennalleen - ja joko lopeta tai jatka suoraan ensimmäiseen merkintääsi: anna sille nimi ja valitse hakutapa ([Alueen, seuraimen tai reitin lisääminen](setup/)).
4. Valitse, mitä ilmoitetaan: kolmetoista [ilmoitustyyppiä](kinds/). Oletuksena kaikki ovat päällä.
5. Laita se kojelaudalle. **Lisää kortti → TomTom** antaa sinulle [integraation mukana tulevan kortin](card/). Tai lisää merkinnän lähde `tomtom_<entry>` [karttakortille](map-card/).
6. Haluatko mieluummin saada tiedon kuin etsiä sitä? Luo automaatio [Report Alerts -mallipohjasta](blueprint/), joka asennetaan integraation mukana. YAMLia ei tarvita.

Lisää itse integraatio vain kerran. Jokainen seuraava merkintä lisätään ”TomTom”-ruudun omasta kohdasta **Lisää esiintymä** - yksi aluetta tai reittiä kohti, kullakin omat entiteettinsä. Avainta kysytään kerran, ja se palvelee niitä kaikkia.

Siinä koko määritys. Muut sivut käsittelevät yksittäisiä asetuksia syvällisemmin.
