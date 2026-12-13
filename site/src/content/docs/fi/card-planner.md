---
title: "Reitin suunnittelu"
description: "Kortin suunnittelija: paikkojen valinta, reitin laskeminen liikenteineen ja tallentaminen merkinnäksi."
---

Kortti laskee reitin siltä seisomalta: valitse paikat, katso matka liikenteineen ja ilmoituksineen ja säilytä se merkintänä, jos se on säilyttämisen arvoinen.

## Paikat

**+ Uusi reitti** aluevalikon lopussa avaa sen alle suunnittelijan: lähtö, niin monta välipistettä kuin haluat ja määränpää. Kukin on entiteetin sijainti, vyöhyke, kartan keskipiste tai osoite, jolle saat ehdotuksia kirjoittaessasi - mistä tahansa, ei vain omasta maastasi, eikä koskaan kotisi sijainnin mukaan painotettuna. Vaihda päät keskenään, lisää tai poista välipisteitä.

![Suunnittelijan paikanvalinta: entiteetin sijainti, vyöhyke, kartan keskipiste tai osoite](../../../assets/docs/tomtom-card-new-route.png)

## Laske

**Laske** piirtää TomTomin tämänhetkisen reitin liikennevirtoineen - vihreä, missä liikenne kulkee vapaasti, keltainen, oranssi tai punainen, missä TomTom arvioi viivettä, harmaa, missä tie on suljettu - oranssin reunan sisään, matka-aikoineen ja viiveineen. Sen varrella olevat ilmoitukset tulevat merkinnän omien tilalle: kartalle symboleina reitin varrelle ja listaan etäisyyksineen reittiä pitkin lähdöstä laskettuna. Kun blitzer.de tai Lufop on päällä, niiden reitin varrella olevat kamerat ja valvonnat ovat mukana; ne haetaan niillä tyypeillä, jotka uusien reittien oletukset kytkevät päälle kullekin lähteelle.

**Hylkää** tai suunnittelijan sulkeminen tuo takaisin merkinnän oman reitin tai ympyrän ja sen ilmoitukset.

![Suunniteltu reitti Sweetwaterista Miamin satamaan Floridassa, piirrettynä liikennevirtoineen oranssin reunan sisään, matka-aikoineen, viiveineen, pituuksineen ja kahdella ilmoituksella, ruuhka ja tietyö, valmiina tallennettavaksi reittimerkinnäksi](../../../assets/docs/tomtom-card-new-route-FL.png)

## Tallenna reitiksi

**Tallenna reitiksi** tekee siitä reittimerkinnän kohdan [TomTom Asetukset](../setup/#tomtom-asetukset) oletuksilla, ja kortti vaihtaa siihen heti, kun sen ensimmäinen haku on saapunut. Painike on ylläpitäjille, joiden Home Assistant sallii luoda merkinnän; kaikki muut saavat reitin ja sen luvut ilman sitä.

Vaakamuodossa suunnittelija on kartan vieressä, listan yläpuolella. Minimimuodossa sitä ei ole. Mitä esikatselu ja tallennettu reitti maksavat, kerrotaan kohdassa [mitä haku maksaa](../quota/#mitä-haku-maksaa).
