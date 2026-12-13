---
title: "Rute"
description: "En rute TomTom beregner på nytt ved hver henting, med trafikken i øyeblikket: feltene, sensorene og hva den koster."
---

En rute TomTom beregner fra en start, en destinasjon og valgfrie viapunkter – og beregner på nytt ved hver henting, med trafikken i øyeblikket: veien som er raskest akkurat nå, hvor lang tid den tar, hvor mye av det som er forsinkelse, og meldingene på nøyaktig den veien. Hvert endepunkt er en sone, et punkt på kartet eller en adresse; en adresse slås opp gjennom TomToms geokoder og vises for deg før den brukes.

## Feltene

| Felt | Beskrivelse |
|---|---|
| **Opprett også returen** | En oppføring til, destinasjon til start, beregnet i den retningen – på en motorvei er returen den andre kjørebanen, og en kø på den ene er ikke en kø på den andre. **Returens navn** gir den navn; «Hjem» og «Jobb», for eksempel. Tilbys bare mens en rute settes opp. |
| **Dager ruten holdes oppdatert**, **Fra**, **Til** | Når ruten i det hele tatt hentes. Utenfor de timene hentes ingenting – verken ruten eller meldingene – før handlingen `tomtom.refresh` ber om det. Alle dager og samme klokkeslett i begge ender betyr alltid; et tidsrom forbi midnatt fortsetter neste dag. Returen har sine egne timer i samme skjema, siden den kjøres på en annen tid av dagen. |
| **Slå opp meldingenes detaljer** | Om Incident Details spørres om resten av en ny melding: hele strekningen, hvor den starter og slutter, veinumrene, TomToms ordlyd og tidspunktene – én forespørsel per fem nye meldinger. På som standard. Av koster ruten ingen Incident Details-forespørsler i det hele tatt, og meldingene viser det selve ruten oppgir: type, sted og forsinkelse. |
| **Minutter mellom detaljoppslag** | Hvor ofte detaljene spørres etter, uavhengig av hvor ofte ruten hentes. Tomt – standarden – er ved hver henting. Med 30 vises en ny melding med det samme slik ruten oppgir den, og detaljene følger innen en halv time: flere meldinger per forespørsel, og ingen for en kø som er borte igjen i mellomtiden. |

Selve ruten tynnes ut til noen hundre punkter og lagres med oppføringen, og erstattes av ruten i øyeblikket ved hver henting. Når den raskeste veien blir en annen, utløser oppføringen en `tomtom_route_changed`-hendelse.

## Hva en rute tilfører

En liverute bringer mer enn meldingene sine:

- Tre sensorer til: **Reisetid**, **Trafikkforsinkelse** og **Rutelengde**, i minutter og kilometer, med tiden uten trafikk, den vanlige tiden for klokkeslettet og øyeblikket de ble beregnet, som attributter.
- **Forsinkelsen** er reisetiden minus tiden på en fri vei – uansett hva som står i veien. TomToms egen `trafficDelayInSeconds` teller bare køer, og et veiarbeid i krabbefart koster minutter den ikke teller.
- På [kortet](../card/): reisetiden stor under tittelen, linjen under som sier hvor mye som er trafikk, i grønt, gult eller rødt, og strekningene av ruten der trafikken går saktere, farget langs linjen.
- Selve meldingene kommer med hver rute, uten ekstra forespørsel: Routing API oppgir det ruten går gjennom – en kø, et veiarbeid, en stengt vei, en ulykke – som strekninger av den, hver med TomToms ID. For de nye spørres Incident Details om resten – TomToms ordlyd, veien, hvor strekningen starter og slutter, siden når og til når – fem meldinger per forespørsel, og svaret beholdes, så en kø som står i en time, slås opp én gang og ikke ved hver henting. Til oppslaget er gjort, viser en melding det strekningen sier. Bare meldinger oppføringen viser, slås opp – en type som er slått av, en kø under **Kø fra denne forsinkelsen** eller en svartelistet melding koster ingen – og **Slå opp meldingenes detaljer** slår oppslagene av eller sprer dem ut.

## Anbefalt for en arbeidsvei

Én rute dit og returen, hver med sine egne timer – 06:00 til 09:00 på hverdager for veien til jobb, 15:00 til 19:00 for veien hjem – hentet hvert 15. minutt. Innenfor de timene er hver henting én Routing-forespørsel, pluss én Incident Details-forespørsel per fem meldinger som er nye; utenfor dem ingen i det hele tatt.
