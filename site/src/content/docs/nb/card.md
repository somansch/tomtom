---
title: "TomTom-kortet"
description: "Kortet som følger med integrasjonen: hvordan du legger det til, de tre formatene, og hva det kan."
---

Integrasjonens eget kort. Én liste som svarer på «hva er på veien min akkurat nå», per oppføring: hver melding TomTom har for den, nærmeste først, med et kart over som enten kan speile listen eller styre den – og, på en liverute, hvor lang tid veien tar akkurat nå.

Det følger med integrasjonen. Det er ingenting å laste ned, ingenting å kopiere til `www` og ingenting å registrere som dashbordressurs: kortet er der, under **TomTom** i kortvelgeren. Ressursen som dukker opp under **Innstillinger → Dashbord → Ressurser**, er integrasjonens egen.

Alt det tegner, finnes allerede i frontendens egen tilstand: meldingene er `geo_location`-entiteter, oppføringsnavnene og søkemodusen kommer fra enhetsregisteret, tidspunktet for siste oppdatering og reisetiden fra oppføringens sensor **Meldinger**, og hva som fortsatt regnes som nytt, fra oppføringens eget tidsvindu. Avstander vises i km eller miles, slik det er valgt under [TomTom Innstillinger](../setup/#tomtom-innstillinger) eller etter enhetssystemet til Home Assistant, og tall, klokkeslett og datoer skrives slik profilen din sier – med tall-, tids- og datoformatet og tidssonen derfra.

Du kan prøve kortet, med editoren, på [startsiden](../../#playground) til dette nettstedet.

## Legge det til

- **Legg til kort → TomTom.** Uten en valgt oppføring tilbyr kortet alle som er satt opp, i en egen nedtrekksmeny.
- **Fanen «Etter entitet» i kortvelgeren.** Velg en melding, et antall eller et tidsvindu, og kortet tilbys for det, allerede låst til oppføringen entiteten hører til.

## Formater

`layout`, den første innstillingen i editoren. Bildet viser alle tre, på en rute i Atlanta:

![TomTom-kortet i de tre formatene på en rute fra Marietta til sentrum av Atlanta: stående og liggende med reisetiden, trafikkforsinkelsen, trafikkflyten på kartet og langs ruten, ulykken og køene på veien, linjen med typer og Google Maps-knappen, og minimalformatet på én linje](../../../assets/docs/tomtom-card-overview.png)

| Verdi | Hva det er |
|---|---|
| `portrait` | Kartet over, listen under. Standarden. |
| `landscape` | Kart og liste side om side. |
| `minimal` | Én linje med opptil fire deler – alt oppføringen melder, hva av det som fortsatt er nytt, hva køene blant det koster, og på en liverute hvor lang tid den tar akkurat nå, farget etter forsinkelsen – der hver åpner popupen med det den telte. |

## Hva det kan

- **Velge oppføringen på kortet**, eller låse det til én.
- **Vise hvor lang tid en liverute tar akkurat nå.** Reisetiden står stort under tittelen, og linjen under sier hvor mye av den som er trafikk, i grønt, gult eller rødt etter terskler du velger.
- **Et kart som svarer til listen.** Et klikk på en oppføring kan sentrere kartet på den meldingen.
- **Tegne en rute på kartet**, under meldingene, tilpasset utsnittet når kortet tegnes første gang; på en ruteoppføring er hver avstand veien langs ruten fra starten, så listen leses i kjørerekkefølge.
- **Tegne veistrekningen hver melding dekker**, som et bånd under symbolet i fargen til typen: mørkerødt for en stengt vei, stripet i hvitt langs midten; oransje for veiarbeid og et stengt felt; rødt for en kø; ravgult for alt annet. Symbolet på kartet og det i starten av meldingens rad har også den fargen, så listen leses som kartet.
- **Ditt eget symbol og din egen farge per type melding**, under **Layout → Generelt → Typer melding** – på kartets markør, båndet langs veien, listen og linjen. Tomt beholder integrasjonens symbol og fargene ovenfor.
- **En linje med typene på kartet**, mellom kart og liste, ett symbol per type kartet inneholder, med hvor mange det er; et klikk skjuler den typen på kartet og i listen, et klikk til henter den tilbake – husket i denne nettleseren for dette kortet.
- **Et klikk på en melding åpner siden dens.** **Klikk på kartet åpner meldingen**, under kartets innstillinger, gjør at et klikk på et symbol åpner en melding fra blitzer.de på kartet til blitzer.de og en TomTom-melding i TomToms ruteplanlegger, zoomet til strekningen. Lufop har ingen side for en fotoboks.
- **Beholde kartet når ingenting er meldt**, tilpasset sirkelen oppføringen søker i, eller ruten dens.
- **Et eget karttema.** **Kartets tema** under **Layout → Kart** tegner kartet lyst eller mørkt uansett dashbordets tema – for eksempel et lyst kart på et mørkt dashbord; **Automatisk** følger temaet i Home Assistant.
- **Åpne oppføringen i Google Maps.** **Vis Google Maps-knappen** under **Innstillinger → Generelt** setter Googles nål øverst til høyre på kartet, og på kartet i minimalformatets popup. Et klikk åpner en rute med start, stopp og destinasjon i Googles ruteplanlegger, og et område eller en sporer ved midtpunktet, i en ny fane. Av som standard.
- **Vise trafikkflyten.** TomToms egen fargelegging av veiene, lagt over kartet mens kortet er synlig. Se [Trafikkflyt](../card-traffic/).
- **Listen følger kartet.** Kartet viser hver melding i oppføringen; listen viser dem som er i den synlige delen av det – panorer eller zoom, og listen følger med. **Listen følger kartet** under **Innhold** slår det av, og listen viser alle. Symbolet til hver melding står på punktet sitt, og det gjør også boblen til en gruppe – ikke på en hale under den – så hvor en melding er, kan leses av kartet.
- **Planlegge en rute på kortet**, med start, stopp og destinasjon, og lagre den som en oppføring. Se [Planlegge en rute](../card-planner/).
- **Sortere etter avstand, nyeste eller eldste.** **Måle avstanden fra oppføringens midtpunkt, fra kartet, eller fra en person eller sone.**
- **Markere det som er nytt**, etter oppføringens egne tidsvinduer, med et merke som begrenser kortet til de nye meldingene.
- **Si hva køene koster**: et rødt merke ved siden av NY-merket legger sammen forsinkelsen til hver melding som har en, og begrenser kortet til de meldingene når det klikkes.
- **Folde sammen en lang liste**, **oppdatere på forespørsel** med en knapp som også sier hvor lenge siden oppføringen sist ble hentet, og **en trykkhandling i minimalformatet**.
- **Si fra når noe mangler.** En linje over listen, og over popupens, når oppføringens siste oppdatering mislyktes og det som vises, er fra før, når et område eller en sporer er uten TomTom-meldinger fordi det ikke er noen Incident Details-forespørsler igjen, og når nye meldinger på en rute kommer uten detaljene sine.

![Google Maps-knappen øverst til høyre på kartet over en rute fra Elizabeth forbi Newark og Clifton til Paterson, New Jersey, med verktøytipset Åpne i Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
