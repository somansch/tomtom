---
title: "TomTom-kortet"
description: "Kortet, der følger med integrationen: sådan tilføjes det, dets tre formater, og hvad det kan."
---

Integrationens eget kort. Én liste, der svarer på "hvad er der på min vej lige nu", pr. post: hver melding, TomTom har for den, nærmeste først, med et landkort over, der enten kan spejle listen eller styre den - og, på en live rute, hvor længe vejen tager lige nu.

Det følger med integrationen. Der er intet at downloade, intet at kopiere til `www` og intet at registrere som ressource til betjeningspanelet: kortet er der, under **TomTom** i kortvælgeren. Den ressource, der står under **Indstillinger → Betjeningspaneler → Ressourcer**, er integrationens egen.

Alt, hvad det tegner, findes allerede i frontendens egen tilstand: meldingerne er `geo_location`-entiteter, posternes navne og deres søgetilstand kommer fra enhedsregistret, tidspunktet "senest opdateret" og rejsetiden fra postens sensor **Meldinger**, og hvad der stadig tæller som nyt, fra postens eget tidsrum. Afstande vises i km eller miles, som valgt under [TomTom Indstillinger](../setup/#tomtom-indstillinger) eller efter din Home Assistants enhedssystem, og tal, klokkeslæt og datoer skrives, som din profil siger - dens tal-, tids- og datoformat og dens tidszone.

Du kan prøve kortet med dets editor på dette websteds [startside](../../#playground).

## Tilføj det

- **Tilføj kort → TomTom.** Uden en valgt post tilbyder kortet hver opsat post i sin egen rullemenu.
- **Fanen "Efter entitet" i kortvælgeren.** Vælg en hvilken som helst melding, tæller eller tidsrum, og kortet tilbydes til det, allerede låst til den post, entiteten hører til.

## Formater

`layout`, den første indstilling i editoren. Billedet viser alle tre, på en rute i Atlanta:

![TomTom-kortet i sine tre formater på en rute fra Marietta ind til Downtown Atlanta: stående og liggende med rejsetiden, trafikforsinkelsen, trafikflowet på landkortet og langs ruten, uheldet og køerne undervejs, bjælken med typer og Google Maps-knappen, og minimalformatet på én linje](../../../assets/docs/tomtom-card-overview.png)

| Værdi | Hvad det er |
|---|---|
| `portrait` | Landkortet øverst, listen nederst. Standarden. |
| `landscape` | Landkort og liste side om side. |
| `minimal` | Én linje med op til fire dele - alt, posten melder, hvad af det der stadig er nyt, hvad køerne iblandt koster, og på en live rute hvor længe den tager lige nu, farvet efter dens forsinkelse - der hver åbner pop-uppet med det, den talte. |

## Hvad det kan

- **Vælg posten på kortet**, eller lås det til én.
- **Vis, hvor længe en live rute tager lige nu.** Rejsetiden står stort under titlen, og linjen under den siger, hvor meget af den der er trafik, i grøn, gul eller rød efter grænser, du selv vælger.
- **Et landkort, der svarer listen.** Et klik på en post kan centrere landkortet på den melding.
- **Tegn en rute på landkortet**, under meldingerne, tilpasset udsnittet, når kortet først tegner den; på en rutepost er hver afstand vejen langs ruten fra dens start, så listen læses i kørerækkefølge.
- **Tegn den vejstrækning, hver melding dækker**, som et bånd under dens symbol i farven for dens type: mørkerød for en spærret vej, med hvide striber ned langs midten; orange for vejarbejde og en spærret vognbane; rød for en kø; ravgul for alt andet. Symbolet på landkortet og det i starten af meldingens række har også den farve, så listen læses som landkortet.
- **Dit eget symbol og din egen farve pr. type melding**, under **Layout → Generelt → Typer af melding** - på landkortets markør, båndet langs vejen, listen og bjælken. Tomt beholder integrationens symbol og farverne ovenfor.
- **En bjælke med typerne på landkortet**, mellem landkort og liste, ét symbol pr. type, landkortet rummer, med hvor mange der er; et klik skjuler den type på landkortet og i listen, et andet bringer den tilbage - huskes i denne browser for dette kort.
- **Et klik på en melding åbner dens side.** **Klik på kortet åbner meldingen**, under landkortets indstillinger, får et klik på et symbol til at åbne en blitzer.de-melding på blitzer.de's kort og en TomTom-melding i TomToms ruteplanlægger, zoomet til dens strækning. Lufop har ingen side for en fartkontrol.
- **Behold landkortet, når intet er meldt**, tilpasset den cirkel, posten søger i, eller dens rute.
- **Et tema kun for landkortet.** **Kortets tema** under **Layout → Landkort** tegner landkortet lyst eller mørkt uanset betjeningspanelets tema - f.eks. et lyst landkort på et mørkt betjeningspanel; **Automatisk** følger Home Assistants tema.
- **Åbn posten i Google Maps.** **Vis Google Maps-knappen** under **Indstillinger → Generelt** sætter Googles nål øverst til højre på landkortet og på landkortet i minimalformatets pop-up. Et klik åbner en rute med dens start, stop og destination i Googles ruteplanlægger, og et område eller en tracker i dets midtpunkt, i en ny fane. Slået fra som standard.
- **Vis trafikflowet.** TomToms egen farvelægning af vejene, lagt over landkortet, mens kortet er synligt. Se [Trafikflow](../card-traffic/).
- **Listen følger landkortet.** Landkortet viser hver af postens meldinger; listen dem inden for den synlige del af det - flyt eller zoom, og listen følger med. **Listen følger landkortet** under **Indhold** slår det fra, og listen viser dem alle. Hver meldings symbol står på sit punkt, og det gør en gruppes boble også - ikke på en hale under det - så det kan aflæses på landkortet, hvor en melding er.
- **Planlæg en rute på kortet**, med start, stop og destination, og gem den som en post. Se [Planlæg en rute](../card-planner/).
- **Sortér efter afstand, nyeste eller ældste.** **Mål afstanden fra postens midtpunkt, fra landkortet eller fra en person eller zone.**
- **Markér det nye**, efter posternes egne tidsrum, med et mærke, der indsnævrer kortet til de nye meldinger.
- **Sig, hvad køerne koster**: et rødt mærke ved siden af NY lægger forsinkelsen sammen for hver melding, der har en, og indsnævrer kortet til de meldinger, når der klikkes på det.
- **Fold en lang liste sammen**, **opdatér efter behov** med en knap, der også siger, hvor længe siden posten sidst blev hentet, og **en handling ved tryk i minimalformatet**.
- **Sig til, når noget mangler.** En linje over listen, og over pop-uppets, mens postens seneste opdatering mislykkedes, og det viste er fra før, mens et område eller en tracker er uden TomTom-meldinger, fordi der ikke er flere Incident Details-anmodninger tilbage, og mens en rutes nye meldinger kommer uden deres detaljer.

![Google Maps-knappen øverst til højre på landkortet for en rute fra Elizabeth forbi Newark og Clifton til Paterson, New Jersey, med værktøjstippet Åbn i Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
