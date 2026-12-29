---
title: "Datakilder"
description: "blitzer.de og Lufop som flere kilder ved siden av TomTom: hva de tilfører, hvor ofte de blir spurt, og grensene deres."
---

TomTom er den ene kilden hver oppføring har. Flere slås på for alle oppføringer samtidig under **⚙ TomTom Innstillinger → Konfigurer → Datakilder**, og hver oppføring velger fortsatt typene sine. En kilde legger bare til det TomTom ikke har, under egne typer: ingenting hentes fra den som TomTom også melder, så ingen melding står to ganger i listen.

## blitzer.de

Fotobokser og trafikkontroller, faste og mobile, i Tyskland og nabolandene. Ingen nøkkel, ingen konto. De kommer under sju typer etter hva som måles – et fast fartskamera, et mobilt, en tilhenger, et rødlyskamera, en strekningsmåling, en avstandskontroll, en politikontroll – hver med sitt eget symbol, alle tegnet i rødt.

En åttende type bringer politiets trafikkmeldinger, som blitzer.de formidler: en utskrevet melding på tysk for ett punkt – «A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn» – i `description`, med veien og byen som sted, under en megafon i den samme rødfargen.

En melding får navn etter nøyaktig hva den er (et kombinert rødlys- og fartskamera, et kamera i en tunnel, en promillekontroll) med fartsgrensen etter – `speed_limit` som attributt – så gate og by, og så merknaden fra blitzer.de i `description` der den har en. Et mobilt kamera eller en mobil kontroll har med fellesskapets bekreftelse: når den siste var, `confirmed_at`, og hvor mange, `confirmations` – kortet viser begge, antallet som opptil tre stjerner. Vekt- og høydekontroller hentes ikke.

Hver melding sier hvem som meldte den, i `provider` – `tomtom`, `blitzer` eller `lufop` – og kortet kan vise kildens logo under symbolet: **Leverandørens logo** under **Innstillinger → Liste**.

### Hvor ofte den blir spurt

I et område blir kilden spurt én gang per henting – og der svaret kommer gruppert tilbake, noe det gjør for en by med mer enn noen hundre markører, spørres det på nytt for hver gruppe i en mindre boks: en sirkel på 10 km over München kom på omtrent 30 forespørsler per henting. Langs en liverute spørres det boks for boks, med 6 km mellom, høyst 40 bokser per henting, og bare det som står innenfor 60 m fra rutens linje, beholdes – veien og kantene, den samme toleransen som Blitzer-integrasjonen har for en rute TomTom har beregnet.

Det er kjent at blitzer.de kan stenge ute en adresse som spør for ofte, så en time mellom hentingene er det fornuftige tempoet for en oppføring med denne kilden på. Hver forespørsel telles i oppføringens sensor **blitzer.de denne måneden** og i installasjonens total; det finnes ingen kvote å måle dem mot. En henting fra blitzer.de som mislykkes, koster ikke TomToms noe: meldingene den sist brakte, blir stående til den svarer igjen, og loggen sier det én gang.

Et ord om hvor det kommer fra: blitzer.de har ikke publisert noe API. Integrasjonen leser det nettstedets eget kart leser, slik Blitzer-integrasjonen har gjort i årevis – noe som kan endres eller stenges når blitzer.de måtte ønske det, og som er grunnen til at kilden er av til du slår den på.

## Lufop

Fotobokser, faste, mobile (også enhetene ved veiarbeid) og for rødt lys, og strekningsmålinger, fra radardatabasen på [lufop.net](https://lufop.net): et dokumentert API med en gratis personlig nøkkel fra [api.lufop.net](https://api.lufop.net/), som legges inn under **Datakilder** sammen med det ene landet alle oppføringer spør om – en forespørsel gjelder ett land, og gratisplanen svarer for Frankrike, Belgia og Sveits, 200 forespørsler om dagen, 10 i minuttet og 200 fotobokser per forespørsel. Med en lagret nøkkel viser listen landene planen dens tillater.

Integrasjonen holder hver forespørsel i installasjonen minst 6,5 s unna den forrige og spør om en rute i sirkler på 5 km hver 8. km, høyst 12 per henting, så en lang rute og et kort intervall er det du må holde øye med opp mot dagens 200.

Fotoboksene kommer under de fire typene Lufop kan skille fra hverandre; `provider` sier `lufop`. Et kamera som både blitzer.de og Lufop har – samme type innenfor 40 m – er én melding, den fra blitzer.de med merknaden og bekreftelsene, og `providers` nevner begge.

### Lufops dag

Lufops plan teller én dag om gangen, fra midnatt til midnatt UTC, så forespørslene telles også etter den samme dagen: **Lufop i dag** per oppføring og for installasjonen, med planens 200 og det som er igjen, som attributter, og kvotevarselet sier fra – som en reparasjon og på sensoren **Kvote i fare** – når dagens antall når andelen som er satt i kvotevarselets seksjon **Lufop** – 80 % med mindre den endres, med sin egen bryter.

Lufops egne tall gjelder der: hvert kvarter spør integrasjonen Lufops nøkkeldokument (et kall som ikke koster noe av kvoten) om hvor mange forespørsler nøkkelen har brukt i dag, og hvor mange planen tillater – Lufop teller også det alt annet som bruker nøkkelen, forbruker, og grensen i en betalt plan erstatter de gratis 200. Sensoren har det som er igjen, som `lufop_remaining_today` og planen som `lufop_plan`.

Når dagen er brukt opp, sier reparasjonen det med egne ord: Lufop avviser hver forespørsel til midnatt UTC, og reparasjonen oppgir det tidspunktet i lokal tid.

![Kortet på tysk på en rute inn til Berlin: ruten med trafikkflyten, linjen med typer ved siden av kartet, et stengt felt fra TomTom med beskrivelsen, og et mobilt fartskamera fra blitzer.de bekreftet av fellesskapet med tre stjerner](../../../assets/docs/tomtom-card-berlin.png)
