---
title: "Mallipohja: Report Alerts"
description: "Mukana tuleva mallipohja: live-hälytykset uusista ilmoituksista ja kooste kaikesta ilmoitetusta, ilman YAMLia."
---

Käyttövalmis automaation [mallipohja](https://github.com/somansch/tomtom/blob/main/custom_components/tomtom/blueprints/automation/tomtom/report_alerts.yaml) kattaa molemmat asiat, joita ihmiset oikeasti haluavat, ilman että YAMLia tarvitsee kirjoittaa. Sen kentät ovat englanniksi: Home Assistant ei käännä mallipohjia.

**Se tulee integraation mukana.** Kun integraatio on määritetty, mallipohja odottaa kohdassa **Asetukset → Automaatiot & tilanteet → Mallipohjat**, ja jäljellä on enää **Luo automaatio**. Julkaisu, joka muuttaa mallipohjaa, tuo uuden version mukanaan, kunhan kopiosi on muuttamaton. Muokkaamaasi kopioon ei kosketa; poista se ja käynnistä uudelleen saadaksesi uuden.

## Mitä se tekee

- **Live-hälytykset (Live alerts)** - vain se, mikä on uutta. Yksi viesti kutakin uutta ilmoitusta kohti heti, kun se ilmestyy. Ei koskaan jo tunnetusta eikä koskaan heti uudelleenkäynnistyksen jälkeen. Aikaikkuna pitää sen hiljaa öisin.
- **Kooste (Digest)** - kaikki parhaillaan ilmoitettu. Yksi viesti, joka luettelee sen, mitä juuri nyt on voimassa, lähin ensin, valitsemaasi pituuteen rajattuna. Laukaise se kellonaikaan, kun joku poistuu vyöhykkeeltä, minkä tahansa entiteetin tilan muutoksesta tai pyynnöstä toiminnolla `automation.trigger`.
- **Yhdet suodattimet molemmille.** Mitkä merkinnät, mitkä ilmoitustyypit ja vähimmäisviive, jotta minuutin ruuhka ei aiheuta viestiä.
- **Läheisyys (Proximity).** Mittaa etäisyys vyöhykkeeseen, henkilöön tai laiteseuraimeen, ilmoita vain se, mikä on säteen sisällä siitä, ja järjestä kooste tuon etäisyyden mukaan.
- **Viestit minne tahansa**: push-ilmoitus Companion Appin kautta, ilmoituskello ja kojelaudan apuri, puhesynteesi ja mikä tahansa muu tavallisella toimintoeditorilla.
- **Muokattava teksti.** `{{ summary }}` antaa valmiin yhden rivin kuvauksen; kooste käy kohteen `reports` itse läpi.

![Report Alerts -mallipohja: osiot ilmoitettaville asioille, live-hälytyksille, koosteelle, läheisyydelle, viestin tekstille, puhelimen push-ilmoituksille, ilmoituksille, puhesynteesille ja omille toiminnoille](../../../assets/docs/tomtom-blueprint.png)

## Tuonti käsin

[![Avaa Home Assistantisi ja näytä mallipohjan tuonti-ikkuna, jossa tietty mallipohja on esitäytetty.](https://my.home-assistant.io/badges/blueprint_import.svg)](https://my.home-assistant.io/redirect/blueprint_import/?blueprint_url=https%3A%2F%2Fraw.githubusercontent.com%2Fsomansch%2Ftomtom%2Fmain%2Fcustom_components%2Ftomtom%2Fblueprints%2Fautomation%2Ftomtom%2Freport_alerts.yaml)

Painike tuo mallipohjan sen sijaan suoraan GitHubista. Kun integraatio on asennettu, et tarvitse sitä: sen kopio menee kansioon `config/blueprints/automation/somansch/`, näkyy listassa toiseen kertaan, eikä integraatio pidä sitä ajan tasalla.
