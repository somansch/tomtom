---
title: "TomTom-kortti"
description: "Integraation mukana tuleva kortti: sen lisääminen, sen kolme muotoa ja mitä se osaa."
---

Integraation oma kortti. Yksi lista, joka vastaa merkintäkohtaisesti kysymykseen ”mitä matkallani on juuri nyt”: kaikki TomTomin siitä antamat ilmoitukset, lähin ensin, ja niiden yläpuolella kartta, joka voi joko peilata listaa tai ohjata sitä - ja live-reitillä se, kuinka kauan matka juuri nyt kestää.

Se tulee integraation mukana. Mitään ei tarvitse ladata, mitään ei tarvitse kopioida kansioon `www` eikä mitään rekisteröidä kojelaudan resurssiksi: kortti on valmiina korttivalitsimessa nimellä **TomTom**. Kohdassa **Asetukset → Kojelaudat → Resurssit** näkyvä resurssi on integraation oma.

Kaikki, mitä se piirtää, on jo käyttöliittymän omassa tilassa: ilmoitukset ovat `geo_location`-entiteettejä, merkintöjen nimet ja hakutapa tulevat laiterekisteristä, viimeisimmän päivityksen hetki ja matka-aika merkinnän anturista **Ilmoitukset**, ja se, mikä lasketaan vielä uudeksi, merkinnän omasta aikaikkunasta. Etäisyydet näytetään kilometreinä tai maileina sen mukaan, mitä kohdassa [TomTom Asetukset](../setup/#tomtom-asetukset) on valittu tai mikä Home Assistantisi yksikköjärjestelmä on, ja luvut, kellonajat ja päivämäärät kirjoitetaan niin kuin profiilisi määrää - sen luku-, aika- ja päivämäärämuodossa ja aikavyöhykkeellä.

Voit kokeilla korttia editoreineen tämän sivuston [aloitussivulla](../../#playground).

## Kortin lisääminen

- **Lisää kortti → TomTom.** Jos merkintää ei ole valittu, kortti tarjoaa jokaisen määritetyn omassa pudotusvalikossaan.
- **Korttivalitsimen välilehti ”Entiteetin mukaan”.** Valitse mikä tahansa ilmoitus, määrä tai aikaikkuna, ja kortti tarjotaan sille, valmiiksi kiinnitettynä merkintään, johon entiteetti kuuluu.

## Muodot

`layout`, editorin ensimmäinen asetus. Kuvassa ovat kaikki kolme, reitillä Atlantassa:

![TomTom-kortti kolmessa muodossaan reitillä Mariettasta Atlantan keskustaan: pysty- ja vaakamuoto, joissa ovat matka-aika, liikenteen viive, liikennevirta kartalla ja reitin varrella, matkan onnettomuus ja ruuhkat, tyyppipalkki ja Google Maps -painike, sekä yksirivinen minimimuoto](../../../assets/docs/tomtom-card-overview.png)

| Arvo | Mikä se on |
|---|---|
| `portrait` | Kartta ylhäällä, lista alhaalla. Oletus. |
| `landscape` | Kartta ja lista vierekkäin. |
| `minimal` | Yksi rivi, jossa on enintään neljä osaa - kaikki, mitä merkintä ilmoittaa, mikä siitä on vielä uutta, kuinka paljon aikaa sen ruuhkat vievät ja live-reitillä se, kuinka kauan se juuri nyt kestää, viiveen mukaan väritettynä - ja jokainen avaa ponnahdusikkunan siihen, minkä se laski. |

## Mitä se osaa

- **Valitse merkintä kortilla** tai kiinnitä kortti yhteen.
- **Näytä, kuinka kauan live-reitti juuri nyt kestää.** Matka-aika on suurena otsikon alla, ja sen alla oleva rivi kertoo, kuinka suuri osa siitä on liikennettä, vihreänä, keltaisena tai punaisena valitsemiesi kynnysten mukaan.
- **Kartta, joka vastaa listaan.** Kohteen napsautus voi keskittää kartan kyseiseen ilmoitukseen.
- **Piirrä reitti kartalle**, ilmoitusten alle, sovitettuna näkymään kortin ensimmäisellä piirrolla; reittimerkinnässä jokainen etäisyys on matka reittiä pitkin sen alusta, joten lista etenee ajojärjestyksessä.
- **Piirrä kunkin ilmoituksen kattama tieosuus** nauhana sen symbolin alle, tyyppinsä värillä: tummanpunainen suljetulle tielle, keskellä valkoisia raitoja; oranssi tietyölle ja suljetulle kaistalle; punainen ruuhkalle; meripihka kaikelle muulle. Kartan symboli ja ilmoituksen rivin alussa oleva symboli ovat samanvärisiä, joten lista luetaan kuin kartta.
- **Oma symboli ja väri kullekin ilmoitustyypille** kohdassa **Asettelu → Yleiset → Ilmoitustyypit** - kartan merkissä, tien varren nauhassa, listassa ja palkissa. Tyhjänä säilyvät integraation symboli ja edellä mainitut värit.
- **Palkki kartalla olevista tyypeistä** kartan ja listan välissä, yksi symboli kutakin kartalla olevaa tyyppiä kohti ja niiden määrä; napsautus piilottaa tyypin kartalta ja listasta, toinen tuo sen takaisin - muistetaan tässä selaimessa tälle kortille.
- **Ilmoituksen napsautus avaa sen sivun.** Kartan asetuksissa oleva **Kartan napsautus avaa ilmoituksen** saa symbolin napsautuksen avaamaan blitzer.de:n ilmoituksen blitzer.de:n kartalla ja TomTomin ilmoituksen TomTomin reittisuunnittelijassa, osuuteensa lähennettynä. Lufopilla ei ole sivua yksittäiselle kameralle.
- **Pidä kartta, kun ilmoituksia ei ole**, sovitettuna ympyrään, josta merkintä hakee, tai sen reittiin.
- **Kartan oma teema.** **Kartan teema** kohdassa **Asettelu → Kartta** piirtää kartan vaaleana tai tummana kojelaudan teemasta riippumatta - vaikkapa vaalean kartan tummalla kojelaudalla; **Automaattinen** seuraa Home Assistantin teemaa.
- **Avaa merkintä Google Mapsissa.** **Näytä Google Maps -painike** kohdassa **Asetukset → Yleiset** lisää Googlen neulan kartan oikeaan yläkulmaan ja minimimuodon ponnahdusikkunan kartalle. Napsautus avaa uuteen välilehteen reitin lähtöineen, välipisteineen ja määränpäineen Googlen reittisuunnittelijassa ja alueen tai seuraimen sen keskipisteessä. Oletuksena pois päältä.
- **Näytä liikennevirta.** TomTomin oma teiden väritys, joka on kartan päällä, kun kortti on näkyvissä. Katso [Liikennevirta](../card-traffic/).
- **Lista seuraa karttaa.** Kartta näyttää merkinnän jokaisen ilmoituksen, lista ne, jotka ovat sen näkyvällä alueella - siirrä tai zoomaa, niin lista seuraa. **Lista seuraa karttaa** kohdassa **Sisältö** kytkee tämän pois, ja lista näyttää kaikki. Jokaisen ilmoituksen symboli on omassa pisteessään, samoin ryhmän kupla - ei sen alla olevan kärjen päässä - joten ilmoituksen paikan voi lukea kartalta.
- **Suunnittele reitti kortilla**, lähtöineen, välipisteineen ja määränpäineen, ja tallenna se merkinnäksi. Katso [Reitin suunnittelu](../card-planner/).
- **Järjestä etäisyyden mukaan, uusin tai vanhin ensin.** **Mittaa etäisyys merkinnän keskipisteestä, kartasta tai henkilöstä tai vyöhykkeestä.**
- **Merkitse uudet** merkinnän omien aikaikkunoiden mukaan, merkillä, joka rajaa kortin uusiin ilmoituksiin.
- **Kerro, mitä ruuhkat maksavat**: punainen merkki UUSI-merkin vieressä laskee yhteen jokaisen viiveellisen ilmoituksen viiveen ja rajaa napsautettaessa kortin niihin.
- **Taita pitkä lista**, **päivitä pyynnöstä** painikkeella, joka myös kertoo, kuinka kauan sitten merkintä viimeksi haettiin, ja **napautustoiminto minimimuodossa**.
- **Kerro, kun jotain puuttuu.** Rivi listan yläpuolella, myös ponnahdusikkunan listan, kun merkinnän viimeisin päivitys epäonnistui ja näkyvillä on sitä edeltävä tilanne, kun alue tai seurain jää ilman TomTom-ilmoituksia, koska Incident Details -pyyntöjä ei ole jäljellä, ja kun reitin uudet ilmoitukset tulevat ilman lisätietoja.

![Google Maps -painike kartan oikeassa yläkulmassa reitillä Elizabethista Newarkin ja Cliftonin ohi Patersoniin New Jerseyssä, vihjetekstinään Avaa Google Mapsissa](../../../assets/docs/tomtom-card-google-maps.png)
