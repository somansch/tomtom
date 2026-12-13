---
title: "Oversikt"
description: "Hva TomTom-integrasjonen gjør for Home Assistant, hvem den er for, og hurtigstarten."
---

Å vite hva som er på veien videre, betyr vanligvis å åpne en app på telefonen. Denne integrasjonen henter TomToms trafikkmeldinger inn i Home Assistant: køer, stengte veier og felt, veiarbeid, ulykker, havarerte kjøretøy og været på veien – og, for en arbeidsvei, hvor lang tid turen tar akkurat nå. De kan stå på dashbordet, mate varslene du allerede bruker, og svare på «hva er der ute akkurat nå» uten at du slår det opp.

Du setter opp et område eller en rute. Et område er et midtpunkt pluss en radius. En rute beregnes av TomTom fra en start og en destinasjon – på nytt ved hver henting, med trafikken i øyeblikket. Det TomTom melder der, kommer som `geo_location`-entiteter. De virker uten videre på Home Assistants [kartkort](https://www.home-assistant.io/dashboards/map/), hver med avstanden, veien, strekningen den dekker, og hva den faktisk er.

Alt kommer fra TomToms egne API-er, med én gratis nøkkel: Traffic Incident Details for meldingene i et område, Routing API for en liverute og meldingene på den, Search API for adressene en rute settes opp med, og Traffic Flow-flisene kortet legger over kartet.

![TomTom-kortet i de tre formatene på en rute fra Marietta til sentrum av Atlanta: stående og liggende med reisetiden, trafikkforsinkelsen, trafikkflyten på kartet og langs ruten, ulykken og køene på veien, linjen med typer og Google Maps-knappen, og minimalformatet på én linje](../../../assets/docs/tomtom-card-overview.png)

Typiske grunner til å bruke den:

- **Få beskjed i det øyeblikket noe nytt dukker opp.** Et pushvarsel, en opplest melding eller det du allerede bruker. [Blåkopien](blueprint/) som følger med, setter det opp uten YAML.
- **Spør hva som er der ute før du drar.** Én melding som lister opp alt som er meldt nå – på et fast klokkeslett, når du drar hjemmefra, eller på forespørsel.
- **Vit hvor lang tid veien tar akkurat nå.** En rute fra start til destinasjon beregnes ved hver henting med trafikken i øyeblikket: veien som er raskest akkurat nå, minuttene den tar og hvor mange av dem som er forsinkelse, som sensorer og på kortet – og meldingene på nøyaktig den veien. Se [Rute](route/).
- **Sett det på et dashbord.** [TomTom-kortet](card/) følger med integrasjonen: oppføringens meldinger som en liste, nærmeste først, med et kart over, veistrekningen hver melding dekker tegnet under symbolet, og reisetiden stor under tittelen. Ingenting å laste ned og ingen ressurs å registrere.
- **Se hvordan trafikken flyter.** Kortets kart legger TomToms trafikkflyt over veiene, hentet for utsnittet på skjermen mens du ser på – så en arbeidsvei du følger med på, viser køen som bygger seg opp før den blir meldt. Se [Trafikkflyt](card-traffic/).
- **Se det på et kart**, med et symbol per type melding, på én kartkilde per oppføring.
- **Følg en arbeidsvei i stedet for en sirkel.** La TomTom beregne ruten, så går søket langs den.
- **Skriv ut en melding på én linje.** Hver entitet har en ferdig `summary`, så et kort eller et varsel bruker ett felt i stedet for seks.

TomTom fører hver melding under en av tretten typer: en kø, et stengt felt, en stengt vei, veiarbeid, en ulykke, et havarert kjøretøy, farlige kjøreforhold, tåke, regn, is, vind, oversvømmelse – og det som ikke kan navngis. Hver er en bryter på oppføringen, så én oppføring kan melde bare stengte veier og ulykker mens en annen tar med alt; se [Typer melding](kinds/).

Én ting til finnes bare på kortet, ikke i en entitet: [trafikkflyten](card-traffic/), veiene farget etter hvordan trafikken går på dem, hentet for den delen av kartet som er på skjermen, og bare mens noen ser på den.

## Hurtigstart

1. **Installer** via [Marketplace (HACS)](installation/#marketplace-hacs) eller [manuelt](installation/#manuelt).
2. Skaff en gratis TomTom API-nøkkel – oppsettet av den første oppføringen forteller deg hvordan, og det tar et minutt: registrer deg på [developer.tomtom.com](https://developer.tomtom.com/), så ligger nøkkelen klar i dashbordet der. Ingen betalingsmåte.
3. Gå til **Innstillinger → Enheter og tjenester → Legg til integrasjon** og søk etter «TomTom». Lim inn nøkkelen, angi standardverdiene hver ny rute starter med – eller la dem stå som de er – og avslutt, eller gå rett videre til den første oppføringen: gi den et navn og velg en søkemodus ([Legge til et område, en sporer eller en rute](setup/)).
4. Velg hva som skal meldes: de tretten [typene melding](kinds/). Alle er på som standard.
5. Sett det på et dashbord. **Legg til kort → TomTom** gir deg [kortet som følger med integrasjonen](card/). Eller legg oppføringens kilde `tomtom_<entry>` inn i [kartkortet](map-card/).
6. Vil du heller få beskjed enn å slå det opp? Opprett en automasjon fra [blåkopien Report Alerts](blueprint/), som installeres sammen med integrasjonen. Uten YAML.

Legg til selve integrasjonen bare én gang. Hver ny oppføring legges til med **Legg til oppføring** på «TomTom»-flisen – én per område eller rute, hver med sine egne entiteter. Nøkkelen spørres det om én gang, og den betjener alle.

Det er hele oppsettet. De andre sidene går grundigere inn på de enkelte valgene.
