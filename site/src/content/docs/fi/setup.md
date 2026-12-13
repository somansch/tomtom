---
title: "Määritys"
description: "Integraation ja sen ensimmäisen merkinnän lisääminen, kolme hakutapaa ja merkintä TomTom Asetukset."
---

Siirry kohtaan **Asetukset → Laitteet & palvelut**. Napsauta oikeassa alakulmassa **Lisää integraatio** ja hae ”TomTom”. Ensimmäisellä kerralla se on itse määritys: [API-avain](../api-key/), sitten [uusien reittien oletukset](#tomtom-asetukset) - päivät ja tunnit, paluumatka, ilmoitustyypit ja valinnaiset asetukset, joista jokainen reitti alkaa, kaikki muutettavissa myöhemmin kohdassa **TomTom Asetukset → Määrittele** - ja lopuksi valinta: **Viimeistele määritys** tai **Lisää ensimmäinen alue, seurain tai reitti nyt**.

Integraatio lisätään vain kerran. Kun haluat seurata paikkoja - vaikkapa sekä ”Koti” että ”Työmatka” - avaa ”TomTom”-ruutu ja käytä sen omaa kohtaa **Lisää esiintymä**. Yksi merkintä aluetta tai reittiä kohti, kullakin omat entiteettinsä.

## Hakutavat

Kun olet nimennyt merkinnän, valitse hakutapa:

- **Alue (säde)** - perinteinen tapa: yksi keskipiste ja säteen ympyrä - katso [Alue ja laiteseurain](../area/).
- **Laiteseurain (säde)** - sama ympyrä, mutta seuraimen ympärillä kiinteän pisteen sijaan - katso [Laiteseurain](../area/#laiteseurain-säde).
- **Reitti (lähtö/määränpää, live liikenteen mukaan)** - reitti, jonka TomTom laskee lähdöstä, määränpäästä ja valinnaisista välipisteistä, uudelleen jokaisella haulla - katso [Reitti](../route/).

Avain annettiin määrityksessä, joten mikään merkintä ei kysy sitä; **TomTom Asetukset** -merkinnän **Määrittele** vaihtaa sen.

## Merkinnän muuttaminen

Jokaista kenttää voi muuttaa myöhemmin. Avaa **Asetukset → Laitteet & palvelut**, etsi merkintä ja napsauta **Määrittele**. Avain vaihdetaan yhdessä paikassa kaikille merkinnöille: **Määrittele** merkinnässä **TomTom Asetukset**, jonka integraatio luo itselleen.

## TomTom Asetukset

**⚙ TomTom Asetukset** on merkintä, jonka määritys luo itse ennen ensimmäistäkään aluetta tai reittiä. Sen kohdassa **Määrittele** on viisi asiaa:

- **API-avain**, jokaiselle merkinnälle - katso [API-avain](../api-key/).
- **Uusien reittien oletukset** - päivät ja tunnit, joina reitti pidetään ajan tasalla, luodaanko paluumatka sen mukana, ilmoitustyypit ja valinnaiset asetukset, joista jokainen uusi reitti alkaa, sekä entiteetti, josta kortilla suunniteltu reitti lähtee.
- **Kiintiövaroitus** - katso [Kiintiö](../quota/).
- **Tietolähteet** - katso [Tietolähteet](../data-sources/).
- **Etäisyyden yksikkö** - kilometrit tai mailit kaikille kohteille kerralla, mittasipa muu Home Assistant missä tahansa: ilmoitusten etäisyydet, niiden `summary`, tapahtumat ja kaikki kortilla. **Home Assistantin yksikkö** on oletus. Sensorilla **Reitin pituus** on oma yksikkönsä, joka vaihdetaan entiteetin asetuksissa.

![Määrittele-valikko merkinnässä TomTom Asetukset: vaihda API-avain, uusien reittien oletukset, kiintiövaroitus ja tietolähteet](../../../assets/docs/tomtom-config.png)
