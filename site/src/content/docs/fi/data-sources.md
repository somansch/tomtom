---
title: "Tietolähteet"
description: "blitzer.de ja Lufop muina lähteinä TomTomin rinnalla: mitä ne lisäävät, kuinka usein niiltä kysytään ja mitkä niiden rajat ovat."
---

TomTom on se yksi lähde, joka jokaisella merkinnällä on. Muut kytketään päälle jokaiselle merkinnälle kerralla kohdassa **⚙ TomTom Asetukset → Määrittele → Tietolähteet**, ja kukin merkintä valitsee silti omat tyyppinsä. Lähde lisää vain sen, mitä TomTomilla ei ole, omina tyyppeinään: siitä ei oteta mitään, minkä TomTomkin ilmoittaa, joten mikään ilmoitus ei ole listassa kahdesti.

## blitzer.de

Nopeusvalvontakamerat ja liikennevalvonnat, kiinteät ja liikkuvat, Saksassa ja sen naapurimaissa. Ei avainta, ei tiliä. Ne jakautuvat seitsemään tyyppiin sen mukaan, mitä mitataan - kiinteä nopeusvalvontakamera, liikkuva, perävaunussa oleva, punaisen valon valvontakamera, keskinopeusvalvonta, turvavälivalvonta, poliisitarkastus - kullakin oma symbolinsa, kaikki punaisella piirrettyinä.

Kahdeksas tyyppi tuo poliisin liikennetiedotteet, jotka blitzer.de välittää: kokonaan kirjoitettu saksankielinen tiedote yhdessä pisteessä - ”A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn” - attribuutissa `description`, paikkana tie ja paikkakunta, symbolina megafoni samalla punaisella.

Ilmoitus nimetään sen mukaan, mikä se tarkalleen on (punaisen valon ja nopeuden valvontakamera, kamera tunnelissa, alkoholivalvonta), ja perässä on sen rajoitus - attribuuttina `speed_limit` - sitten katu ja paikkakunta ja sitten blitzer.de:n oma huomautus attribuutissa `description`, jos sellainen on. Liikkuvalla kameralla tai valvonnalla on yhteisön vahvistus: milloin viimeisin annettiin, `confirmed_at`, ja kuinka monta niitä on, `confirmations` - kortti näyttää molemmat, määrän enintään kolmena tähtenä. Paino- ja korkeusvalvontoja ei kysytä.

Jokainen ilmoitus kertoo ilmoittajansa attribuutissa `provider` - `tomtom`, `blitzer` tai `lufop` - ja kortti voi näyttää lähteen logon symbolin alla: **Palveluntarjoajan logo** kohdassa **Asetukset → Lista**.

### Kuinka usein siltä kysytään

Alueella lähteeltä kysytään kerran hakua kohti - ja kun vastaus tulee ryhmiteltynä, kuten kaupungissa muutaman sadan merkin yläpuolella, kutakin ryhmää kysytään uudelleen pienemmällä laatikolla: 10 km:n ympyrä Münchenin yllä vaati noin 30 pyyntöä hakua kohti. Live-reitin varrella kysytään laatikko kerrallaan, 6 km:n välein, enintään 40 laatikkoa hakua kohti, ja vain se, mikä on enintään 60 metrin päässä reitin viivasta, pidetään - tie ja sen pientareet, sama toleranssi, jota Blitzer-integraatio käyttää TomTomin laskemalle reitille.

blitzer.de:n tiedetään sulkeneen ulos osoitteen, joka kysyy siltä liian usein, joten tunti hakujen välissä on järkevä tahti merkinnälle, jolla tämä lähde on päällä. Jokainen pyyntö lasketaan merkinnän anturiin **blitzer.de tässä kuussa** ja asennuksen kokonaismäärään; kiintiötä, johon niitä verrattaisiin, ei ole. Epäonnistunut blitzer.de-haku ei vaikuta TomTomin hakuun: sen viimeksi tuomat ilmoitukset säilyvät, kunnes se taas vastaa, ja loki kertoo siitä kerran.

Sana siitä, mistä tiedot tulevat: blitzer.de ei ole julkaissut API:a. Integraatio lukee sen, minkä sivuston oma kartta lukee, kuten Blitzer-integraatio on tehnyt vuosia - blitzer.de voi muuttaa tai sulkea sen harkintansa mukaan, ja siksi lähde on pois päältä, kunnes kytket sen päälle.

## Lufop

Nopeusvalvontakamerat, kiinteät, liikkuvat (mukaan lukien tietyömaiden laitteet) ja punaisen valon kamerat, sekä keskinopeusvalvonnat [lufop.netin](https://lufop.net) kameratietokannasta: dokumentoitu API, jonka ilmainen henkilökohtainen avain saadaan osoitteesta [api.lufop.net](https://api.lufop.net/). Avain annetaan kohdassa **Tietolähteet** yhdessä sen ainoan maan kanssa, jota jokainen merkintä kysyy - pyyntö rajataan yhteen maahan, ja ilmaispaketti vastaa Ranskasta, Belgiasta ja Sveitsistä, 200 pyyntöä päivässä, 10 minuutissa ja 200 kameraa pyyntöä kohti. Kun avain on tallennettu, luettelo tarjoaa maat, jotka sen paketti sallii.

Integraatio pitää asennuksen jokaisen pyynnön vähintään 6,5 sekunnin päässä edellisestä ja kysyy reitin 5 km:n ympyröinä 8 km:n välein, enintään 12 hakua kohti, joten päivän 200 pyynnön kannalta on varottava pitkää reittiä ja lyhyttä väliä.

Kamerat jakautuvat neljään tyyppiin, jotka Lufop osaa erottaa; attribuutissa `provider` lukee `lufop`. Kamera, jonka sekä blitzer.de että Lufop luettelevat - sama tyyppi 40 metrin sisällä - on yksi ilmoitus, blitzer.de:n omansa huomautuksineen ja vahvistuksineen, ja `providers` nimeää molemmat.

### Lufopin päivä

Lufopin paketti laskee päivän kerrallaan, keskiyöstä keskiyöhön UTC, joten sen pyynnötkin lasketaan samalla päivällä: **Lufop tänään** merkintää kohti ja koko asennukselle, attribuutteinaan paketin 200 ja jäljellä oleva määrä, ja kiintiövaroitus kertoo siitä - korjauksena ja anturilla **Kiintiö vaarassa** - kun tämän päivän määrä saavuttaa kiintiövaroituksen osiossa **Lufop** asetetun osuuden - 80 %, ellei sitä ole muutettu, omalla kytkimellään.

Siellä ratkaisevat Lufopin omat luvut: neljännestunnin välein integraatio kysyy Lufopin avaindokumentista (kutsu, joka ei kuluta kiintiötä), kuinka monta pyyntöä avain on käyttänyt tänään ja kuinka monta sen paketti sallii - Lufop laskee kaiken muunkin, mikä avainta käyttää, ja maksullisen paketin raja korvaa ilmaisen 200:n. Anturissa on jäljellä oleva määrä attribuuttina `lufop_remaining_today` ja paketti attribuuttina `lufop_plan`.

Kun päivä on käytetty, korjaus kertoo sen omin sanoin: Lufop hylkää jokaisen pyynnön keskiyöhön UTC asti, ja korjaus ilmoittaa tuon ajan paikallisessa ajassa.

![Kortti saksaksi reitillä Berliiniin: reitti liikennevirtoineen, tyyppipalkki kartan vieressä, suljettu kaista TomTomilta kuvauksineen ja liikkuva nopeusvalvontakamera blitzer.de:ltä, yhteisön kolmella tähdellä vahvistama](../../../assets/docs/tomtom-card-berlin.png)
