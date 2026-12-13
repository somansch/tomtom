---
title: "Opsætning"
description: "Tilføj integrationen og dens første post, de tre søgetilstande og posten TomTom Indstillinger."
---

Gå til **Indstillinger → Enheder & tjenester**. Brug **Tilføj integration** nederst til højre, og søg efter "TomTom". Første gang er det selve opsætningen: [API-nøglen](../api-key/), så [standardværdierne for nye ruter](#tomtom-indstillinger) - dagene og timerne, vejen tilbage, typerne af melding og de valgfrie indstillinger, hver rute starter med, som alle kan ændres senere under **TomTom Indstillinger → Konfigurér** - og så valget: **Afslut opsætningen** eller **Tilføj det første område, den første tracker eller rute nu**.

Integrationen tilføjes kun én gang. For at holde øje med flere steder - f.eks. både "Hjem" og "Pendlertur" - åbner du "TomTom"-flisen og bruger dens egen **Tilføj emne**. Én post pr. område eller rute, hver med sine egne entiteter.

## Søgetilstandene

Når du har givet posten et navn, vælger du en søgetilstand:

- **Område (radius)** - den klassiske tilstand: ét midtpunkt plus en radiuscirkel - se [Område og enhedssporing](../area/).
- **Enhedssporing (radius)** - den samme cirkel, om en tracker i stedet for et fast punkt - se [Enhedssporing](../area/#enhedssporing-radius).
- **Rute (start/destination, live med trafikken)** - den rute, TomTom beregner fra en start, en destination og valgfrie viapunkter, igen ved hver forespørgsel - se [Rute](../route/).

Nøglen blev angivet under opsætningen, så ingen post spørger om den; **Konfigurér** på posten **TomTom Indstillinger** udskifter den.

## Ændr en post

Hvert felt kan ændres senere. Åbn **Indstillinger → Enheder & tjenester**, find posten, og klik på **Konfigurér**. Nøglen ændres ét sted for alle poster: **Konfigurér** på posten **TomTom Indstillinger**, som integrationen selv opretter.

## TomTom Indstillinger

**⚙ TomTom Indstillinger** er en post, opsætningen selv laver, før noget område eller nogen rute. Dens **Konfigurér** har fem ting:

- **API-nøglen**, for alle poster - se [API-nøglen](../api-key/).
- **Standardværdier for nye ruter** - de dage og timer, en rute holdes opdateret i, om vejen tilbage oprettes sammen med den, typerne af melding og de valgfrie indstillinger, hver ny rute starter med, og den entitet, en rute planlagt på kortet starter fra.
- **Kvoteadvarsel** - se [Kvote](../quota/).
- **Datakilder** - se [Datakilder](../data-sources/).
- **Afstandsenhed** - kilometer eller miles for alle poster på én gang, uanset hvad resten af Home Assistant måler i: meldingernes afstande, deres `summary`, hændelserne og alt på kortet. **Home Assistants enhed** er standarden. Sensoren **Rutelængde** har sin egen enhed, som ændres i entitetens indstillinger.

![Konfigurér på posten TomTom Indstillinger: skift API-nøglen, standardværdierne for nye ruter, kvoteadvarslen og datakilderne](../../../assets/docs/tomtom-config.png)
