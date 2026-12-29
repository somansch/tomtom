---
title: "Datakilder"
description: "blitzer.de og Lufop som yderligere kilder ud over TomTom: hvad de tilføjer, hvor ofte de spørges, og deres grænser."
---

TomTom er den ene kilde, hver post har. Yderligere slås til for alle poster på én gang under **⚙ TomTom Indstillinger → Konfigurér → Datakilder**, og hver post vælger stadig sine typer. En kilde tilføjer kun det, TomTom ikke har, under sine egne typer: intet tages fra den, som TomTom også melder, så ingen melding står på listen to gange.

## blitzer.de

Fartkameraer og trafikkontroller, faste og mobile, i Tyskland og nabolandene. Ingen nøgle, ingen konto. De kommer under syv typer efter, hvad der måles - et fast fartkamera, et mobilt, en anhænger, et rødlyskamera, en strækningskontrol, en afstandskontrol, en politikontrol - hver med sit eget symbol, alle tegnet i rødt.

En ottende type bringer politiets trafikmeldinger, som blitzer.de giver videre: en udskrevet meddelelse på tysk for ét punkt - "A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn" - i `description`, med vejen og byen som sted, under en megafon i den samme røde farve.

En melding navngives efter, hvad den præcist er (et rødlys- og fartkamera, et kamera i en tunnel, en spritkontrol) med dens hastighedsgrænse efter - `speed_limit` som attribut - så gade og by og så blitzer.de's egen note om den i `description`, hvor der er en. Et mobilt kamera eller en mobil kontrol bærer fællesskabets bekræftelse: hvornår den seneste var, `confirmed_at`, og hvor mange, `confirmations` - kortet viser begge, antallet som op til tre stjerner. Der spørges ikke om vægt- og højdekontroller.

Hver melding siger, hvem der meldte den, i `provider` - `tomtom`, `blitzer` eller `lufop` - og kortet kan vise kildens logo under dens symbol: **Udbyderens logo** under **Indstillinger → Liste**.

### Hvor ofte den spørges

I et område spørges kilden én gang pr. forespørgsel - og hvor svaret kommer grupperet tilbage, hvilket en by gør over et par hundrede markører, spørges der igen om hver gruppe i en mindre boks: en cirkel på 10 km over München blev til omkring 30 anmodninger pr. forespørgsel. Langs en live rute spørges den boks for boks, med 6 km imellem, højst 40 bokse pr. forespørgsel, og kun det, der står inden for 60 m af rutens linje, beholdes - vejen og dens rabatter, den samme tolerance, som Blitzer-integrationen bruger for en rute, TomTom har beregnet.

blitzer.de er kendt for at lukke en adresse ude, der spørger for ofte, så en time mellem forespørgsler er det fornuftige tempo for en post med denne kilde slået til. Hver anmodning tælles under postens sensor **blitzer.de denne måned** og installationens samlede tal; der er ingen kvote at holde dem op imod. En forespørgsel til blitzer.de, der fejler, koster ikke TomToms noget: meldingerne, den sidst bragte, bliver stående, indtil den svarer igen, og loggen siger det én gang.

Et ord om, hvor det kommer fra: blitzer.de har ikke offentliggjort et API. Integrationen læser det, webstedets eget kort læser, som Blitzer-integrationen har gjort i årevis - det kan ændre sig eller lukke efter blitzer.de's skøn, og derfor er kilden slået fra, indtil du slår den til.

## Lufop

Fartkameraer, faste, mobile (heriblandt enhederne ved vejarbejde) og rødlyskameraer, samt strækningskontroller, fra radardatabasen på [lufop.net](https://lufop.net): et dokumenteret API med en gratis personlig nøgle fra [api.lufop.net](https://api.lufop.net/), der indtastes under **Datakilder** sammen med det ene land, hver post spørger om - en anmodning gælder ét land, og den gratis plan svarer for Frankrig, Belgien og Schweiz, 200 anmodninger om dagen, 10 i minuttet og 200 fartkontroller pr. anmodning. Med en gemt nøgle viser listen de lande, som dens plan tillader.

Integrationen holder hver anmodning i installationen mindst 6,5 s fra den forrige og spørger om en rute i cirkler på 5 km for hver 8 km, højst 12 pr. forespørgsel, så det er en lang rute og et kort interval, du skal holde op imod dagens 200.

Fartkontrollerne kommer under de fire typer, Lufop kan skelne; `provider` siger `lufop`. Et kamera, som både blitzer.de og Lufop har - den samme type inden for 40 m - er én melding, blitzer.de's med dens note og dens bekræftelser, og `providers` nævner begge.

### Lufops dag

Lufops plan tæller én dag ad gangen, fra midnat til midnat UTC, så dens anmodninger tælles også efter den samme dag: **Lufop i dag** pr. post og for installationen, med planens 200 og det, der er tilbage, som attributter, og kvoteadvarslen siger til - som en reparation og på sensoren **Kvote i fare** - når dagens antal når den andel, der er sat i kvoteadvarslens afsnit **Lufop** - 80 %, medmindre det er ændret, med sin egen kontakt.

Her tæller Lufops egne tal: hvert kvarter spørger integrationen Lufops nøgledokument (et kald, der ikke koster kvote), hvor mange anmodninger nøglen har brugt i dag, og hvor mange dens plan tillader - Lufop tæller også alt andet, der bruger nøglen, og en betalt plans grænse erstatter de gratis 200. Sensoren har det, der er tilbage, som `lufop_remaining_today` og planen som `lufop_plan`.

Når dagen er brugt op, siger reparationen det med sine egne ord: Lufop afviser hver anmodning indtil midnat UTC, og reparationen angiver det tidspunkt i lokal tid.

![Kortet på tysk på en rute ind til Berlin: ruten med dens trafikflow, bjælken med typer ved siden af landkortet, en spærret vognbane fra TomTom med dens beskrivelse og et mobilt fartkamera fra blitzer.de, bekræftet af fællesskabet med tre stjerner](../../../assets/docs/tomtom-card-berlin.png)
