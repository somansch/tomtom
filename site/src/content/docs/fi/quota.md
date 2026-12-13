---
title: "Kiintiö"
description: "Mitä kukin haku maksaa, miten integraatio laskee, milloin se varoittaa ja mitä tapahtuu, kun kiintiö on käytetty."
---

TomTomin ilmainen taso on tietty määrä pyyntöjä API:a kohti kuukaudessa. Integraatio laskee jokaisen lähettämänsä pyynnön, varoittaa ennen kuin kuukauden pyynnöt loppuvat, voi rajata päivän kulutuksen ja pitää jokaisen merkinnän käynnissä, kun jollakin API:lla ei ole pyyntöjä jäljellä.

## Mitä haku maksaa

| API | Mihin sitä käytetään | Ilmaista kuukaudessa |
|---|---|---|
| Traffic Incident Details | alueen tai seuraimen ilmoitukset: yksi pyyntö hakua kohti, yksi lisää kutakin haun 10 000 km²:ä kohti. Reitillä yksi viittä uutta ilmoitusta kohti, kysytään kerran | **2 500** |
| Routing | live-reitti ja sen ilmoitukset: yksi pyyntö hakua kohti reitin tunteina; kortin suunnittelijassa yksi esikatselulle ja yksi tallennettaessa (paluumatkan kanssa kaksi) | 20 000 |
| Search (Geocoding) | osoitteet, joilla reitti määritetään; se yksi haku, joka tarkistaa avaimen | 20 000 |
| Search API | ehdotukset, kun osoitetta kirjoitetaan kortin suunnittelijassa: yksi pyyntö kirjoitustaukoa kohti (kolmesta kirjaimesta alkaen) | **2 500** |
| Traffic Flow -rasteriruudut | virta kortin kartalla: muutama näkymää kohti, haetaan uudelleen merkinnän jokaisella haulla, kun joku katsoo | 200 000 |

Incident Detailsin 2 500 on se, jonka mukaan kannattaa suunnitella: se on noin kolme hakua tunnissa asennuksen kaikille merkinnöille yhteensä. Oletustunnilla alue kuluttaa noin 720 kuukaudessa; live-reitti vain sen, mitä sen uudet ilmoitukset maksavat, sillä itse ilmoitukset tulevat Routing-pyynnön mukana. Jokainen lomake kertoo, mitä sen merkintä maksaa. Mitä TomTom veloittaa ilmaisen tason ylittävältä osalta, on sen [hinnastosivulla](https://developer.tomtom.com/pricing).

Mikä pitää määrän pienenä:

- **Pidempi päivitysväli** alueella tai seuraimella: jokainen haku on yksi Incident Details -pyyntö. Arvolla **0** merkintä haetaan vain, kun toiminto `tomtom.refresh` sitä pyytää.
- **Päivät ja tunnit reitillä**: niiden ulkopuolella ei haeta mitään.
- **Hae ilmoitusten lisätiedot** pois päältä reitillä, tai sen alla oleva **Lisätietojen hakuväli minuutteina** - katso [Reitti (lähtö/määränpää)](../route/).
- **Liikennevirta harvemmilla korteilla**: sen ruuduilla on oma kiintiönsä.

## Laskenta

Jokaisella merkinnällä on anturi **TomTom-pyynnöt tässä kuussa**, attribuutteinaan määrä API:a kohti, ja sen rinnalla yksi anturi kullekin API:lle. Laitteella **TomTom Yleiset** on sama kaikille merkinnöille yhteensä, joten kuukauden kulutus on laitesivulla ja historiassa - katso [Luodut entiteetit](../entities/). Ne laskevat sen, mitä tämä integraatio pyytää: muuallakin käytetyn avaimen lukema on TomTomilla suurempi.

![Laitteen TomTom Yleiset diagnostiikka-anturit: kaikki pyynnöt tässä kuussa, yksi laskuri API:a kohti sekä blitzer.de ja virtaruudut, Lufop tänään ja Kiintiö vaarassa, jonka tila on OK](../../../assets/docs/tomtom-quota-check.png)

## Varoitus ennen kuukauden pyyntöjen loppumista

Kuukauden kahdeksannesta päivästä alkaen jokaisen API:n määrä ennustetaan kuukauden loppuun tähänastisella tahdilla, kuukauden oman pituuden mukaan. Varoitus tulee kahdessa vaiheessa, kumpikin korjauksena kohdassa **Asetukset → Järjestelmä → Korjaukset**, ja se nimeää API:n ja luvut - ”14200 / 20000 ilmaista Routing-pyyntöä 18 päivän jälkeen; tällä tahdilla noin 24500 kuun loppuun mennessä”:

| Vaihe | Milloin | Korjaus |
|---|---|---|
| Ensimmäinen | Ennuste saavuttaa tietyn osuuden ilmaisesta kiintiöstä - 80 %, ellei toisin ole asetettu. | **Kuukauden Routing-pyynnöt käyvät vähiin** |
| Toinen | Ennuste saavuttaa koko kiintiön. | **Routing-kiintiö ei riitä kuukaudeksi** |

Molemmat poistuvat itsestään, kun tahti laskee, ja uuden kuukauden alkaessa. Laitteen TomTom Yleiset anturi **Kiintiö vaarassa** on päällä molempien ajan automaatiota varten, joka välittää tiedon eteenpäin, ja ennuste on jokaisessa API-kohtaisessa anturissa attribuuttina `projected_month`.

## Incident Detailsin päiväraja

Varoitus ei pysäytä mitään; päiväraja pysäyttää. **Incident Details -pyyntöjä päivässä enintään** laskee kaikki merkinnät yhteen keskiyöstä keskiyöhön UTC. Kun raja on saavutettu, yhtään Incident Details -pyyntöä ei lähetetä ennen seuraavaa päivää - samoin seurauksin kuin [käytetyllä kiintiöllä](#kun-kiintiö-on-käytetty) - ja korjaus **Päivän Incident Details -pyynnöt on käytetty** nimeää määrän, rajan ja päättymisajan omalla aikavyöhykkeelläsi. **Kiintiö vaarassa** on sillä välin päällä.

**80**, ellei toisin ole asetettu, jolloin 2 500 riittää koko kuukaudeksi; **0** tarkoittaa, ettei rajaa ole. Yksi 15 minuutin välein haettava alue on 96 päivässä: pidennä sen väliä tai nosta lukua.

## Kun kiintiö on käytetty

TomTom laskee API:a kohti ja vastaa sille, jolla ei ole pyyntöjä jäljellä, *insufficient funds*, kun taas muut vastaavat edelleen. Se ei ole hylätty avain: integraatio luo korjauksen **TomTomilla ei ole Incident Details-pyyntöjä jäljellä**, jossa ovat API ja kuukauden määrä, ja jokainen merkintä jatkaa sillä, mitä se yhä saa.

| Merkintä | Ilman Incident Detailsia |
|---|---|
| Alue, seurain | Ei TomTom-ilmoituksia. Muiden lähteiden nopeusvalvontakamerat ja liikennevirta säilyvät. |
| Reitti | Reitti, sen matka-aika ja sen ilmoitukset säilyvät. Uudet ilmoitukset tulevat sellaisina kuin reitti itse ne nimeää - laji, paikka ja viive - ilman koko osuutta, tienumeroita, TomTomin sanamuotoa ja sen aikoja. |

- Merkinnän anturissa **Ilmoitukset** lukee niin kauan `incident_details_ok: false`, ja [kortti](../card/) kertoo siitä listansa yläpuolella.
- API:lta kysytään uudelleen seuraavalla sille kuuluvalla pyynnöllä, aikaisintaan tunnin kuluttua hylkäyksestä. Korjaus poistuu ensimmäisen vastauksen myötä, eikä sen mukana palaavia ilmoituksia ilmoiteta uusina.
- Ilman Routingia reittiä ei voi laskea: sen haku epäonnistuu - katso [kun pyyntö epäonnistuu](#kun-pyyntö-epäonnistuu).

![Kortti reitillä Mariettasta Atlantan keskustaan matka-aikoineen, karttoineen ja tietyöilmoituksineen, ja listan yläpuolella rivi: Uudet ilmoitukset tulevat ilman lisätietoja: Incident Details -pyynnöt on toistaiseksi käytetty](../../../assets/docs/tomtom-card-quota-reached.png)

## Kiintiöasetukset

Kohdassa **TomTom Asetukset → Määrittele → Kiintiövaroitus** on kaksi osiota, jotka ovat taitettuina, kunnes ne avataan:

| Osio | Kenttä | Oletus | Mitä se tekee |
|---|---|---|---|
| **TomTom** | **Varoita, kun kuukauden pyynnöt käyvät vähiin tai eivät riitä** | päällä | [Kuukauden varoituksen](#varoitus-ennen-kuukauden-pyyntöjen-loppumista) molemmat vaiheet. |
| **TomTom** | **Varoita tästä osuudesta kuukauden pyynnöistä alkaen** | 80 % | Mistä ensimmäinen vaihe alkaa; arvolla 100 % vaiheet ovat yksi ja sama. Ennen versiota 1.1.0 tehty asennus säilyttää 100 %, joka sillä oli. |
| **TomTom** | **Incident Details -pyyntöjä päivässä enintään** | 80 | [Päiväraja](#incident-detailsin-päiväraja); 0 tarkoittaa, ettei rajaa ole. |
| **Lufop** | **Varoita, kun päivän pyynnöt käyvät vähiin tai loppuvat** | päällä | Sama Lufopin päivälle - katso [Tietolähteet](../data-sources/). |
| **Lufop** | **Varoita tästä päivän pyyntöjen osuudesta alkaen** | 80 % | Mistä Lufopin ensimmäinen vaihe alkaa; toinen tulee, kun päivän kaikki pyynnöt on käytetty. |

Kytkimet koskevat varoituksia. Kiintiö, jonka TomTom sanoo olevan käytetty, ja saavutettu päiväraja ilmoitetaan niistä riippumatta.

## Kun pyyntö epäonnistuu

TomTomin hylkäämä pyyntö saa haun epäonnistumaan silloin, kun merkintä ei tule toimeen ilman sitä - avain, joka lakkasi toimimasta, tai reitti, jolla ei ole Routing-pyyntöjä jäljellä. Kolme epäonnistunutta hakua peräkkäin luo kohtaan **Asetukset → Järjestelmä → Korjaukset** korjauksen, joka nimeää syyn.

TomTom rajaa ilmaisen avaimen myös viiteen pyyntöön sekunnissa, kaikki API:t yhteensä. Integraatio pitää asennuksen jokaisen pyynnön yhden portin takana, neljä sekunnissa ja enintään neljä yhtä aikaa kesken, joten uudelleenkäynnistys, joka käynnistää jokaisen merkinnän kerralla, pysyy rajan sisällä.
