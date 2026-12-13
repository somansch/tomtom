---
title: "Sette opp"
description: "Legge til integrasjonen, den første oppføringen, de tre søkemodusene og oppføringen TomTom Innstillinger."
---

Gå til **Innstillinger → Enheter og tjenester**. Bruk **Legg til integrasjon** nederst til høyre og søk etter «TomTom». Første gang er det selve oppsettet: [API-nøkkelen](../api-key/), så [standardverdiene for nye ruter](#tomtom-innstillinger) – dagene og timene, returen, typene melding og de valgfrie innstillingene hver rute starter med, som alle kan endres senere under **TomTom Innstillinger → Konfigurer** – og så valget: **Fullfør oppsettet**, eller **Legg til det første området, sporeren eller ruten nå**.

Integrasjonen legges til bare én gang. For å følge steder – for eksempel både «Hjem» og «Arbeidsvei» – åpner du «TomTom»-flisen og bruker **Legg til oppføring** der. Én oppføring per område eller rute, hver med sine egne entiteter.

## Søkemodusene

Når oppføringen har fått et navn, velger du en søkemodus:

- **Område (radius)** – den klassiske modusen: ett midtpunkt pluss en radiussirkel – se [Område og enhetssporer](../area/).
- **Enhetssporer (radius)** – den samme sirkelen, rundt en sporer i stedet for et fast punkt – se [Enhetssporer](../area/#enhetssporer-radius).
- **Rute (start/destinasjon, live med trafikken)** – ruten TomTom beregner fra en start, en destinasjon og valgfrie viapunkter, på nytt ved hver henting – se [Rute](../route/).

Nøkkelen ble oppgitt under oppsettet, så ingen oppføring spør etter den; **Konfigurer** på oppføringen **TomTom Innstillinger** bytter den ut.

## Endre en oppføring

Hvert felt kan endres senere. Åpne **Innstillinger → Enheter og tjenester**, finn oppføringen og klikk på **Konfigurer**. Nøkkelen endres på ett sted for alle oppføringer: **Konfigurer** på oppføringen **TomTom Innstillinger**, som integrasjonen lager for seg selv.

## TomTom Innstillinger

**⚙ TomTom Innstillinger** er en oppføring oppsettet lager av seg selv, før noe område eller noen rute. **Konfigurer** på den har fem ting:

- **API-nøkkelen**, for alle oppføringer – se [API-nøkkelen](../api-key/).
- **Standardverdier for nye ruter** – dagene og timene en rute holdes oppdatert i, om returen opprettes sammen med den, typene melding og de valgfrie innstillingene hver ny rute starter med, og entiteten en rute planlagt på kortet starter fra.
- **Kvotevarsel** – se [Kvote](../quota/).
- **Datakilder** – se [Datakilder](../data-sources/).
- **Avstandsenhet** – kilometer eller miles for alle oppføringer på én gang, uansett hva resten av Home Assistant måler i: avstandene i meldingene, `summary`, hendelsene og alt på kortet. **Enheten til Home Assistant** er standarden. Sensoren **Rutelengde** har sin egen enhet, som endres i innstillingene til entiteten.

![Konfigurer på oppføringen TomTom Innstillinger: bytt API-nøkkel, standardverdiene for nye ruter, kvotevarselet og datakildene](../../../assets/docs/tomtom-config.png)
