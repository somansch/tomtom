---
title: "Rute"
description: "En rute, TomTom beregner igen ved hver forespørgsel, med øjeblikkets trafik: dens felter, dens sensorer, og hvad den koster."
---

En rute, TomTom beregner fra en start, en destination og valgfrie viapunkter - og beregner igen ved hver forespørgsel, med øjeblikkets trafik: den vej, der er hurtigst lige nu, hvor længe den tager, hvor meget af det der er forsinkelse, og meldingerne på netop den vej. Hver ende er en zone, et punkt på kortet eller en adresse; en adresse slås op gennem TomToms geokoder og vises, før den tages i brug.

## Felterne

| Felt | Beskrivelse |
|---|---|
| **Opret også vejen tilbage** | En anden post, destination til start, beregnet i den retning - på en motorvej er vejen tilbage den anden kørebane, og en kø på den ene er ikke en kø på den anden. **Navn på vejen tilbage** navngiver den; f.eks. "Hjem" og "Arbejde". Tilbydes kun, mens en rute sættes op. |
| **Dage, ruten holdes opdateret**, **Fra**, **Til** | Hvornår ruten overhovedet forespørges. Uden for de timer hentes intet - hverken ruten eller meldingerne - før handlingen `tomtom.refresh` beder om det. Hver dag og det samme klokkeslæt i begge ender betyder altid; et tidsrum hen over midnat fortsætter til næste dag. Vejen tilbage har sine egne timer i den samme formular, da den køres på et andet tidspunkt af dagen. |
| **Slå meldingernes detaljer op** | Om Incident Details spørges om resten af en ny melding: hele strækningen, hvor den begynder og slutter, vejnumrene, TomToms ordlyd og tidspunkterne - én anmodning pr. fem nye meldinger. Slået til som standard. Slået fra koster ruten slet ingen Incident Details-anmodning, og dens meldinger viser det, ruten selv nævner: art, sted og forsinkelse. |
| **Minutter mellem detaljeopslag** | Hvor ofte der spørges om detaljerne, uafhængigt af hvor ofte ruten forespørges. Tomt - standarden - er ved hver forespørgsel. Med 30 vises en ny melding straks, sådan som ruten nævner den, og dens detaljer følger inden for en halv time: flere meldinger pr. anmodning, og ingen for en kø, der i mellemtiden er væk igen. |

Selve ruten udtyndes til et par hundrede punkter og gemmes med posten og erstattes af øjeblikkets rute ved hver forespørgsel. Når den hurtigste vej bliver en anden, udløser posten en `tomtom_route_changed`-hændelse.

## Hvad en rute tilføjer

En live rute bringer mere end sine meldinger:

- Tre sensorer mere: **Rejsetid**, **Trafikforsinkelse** og **Rutelængde**, i minutter og kilometer, med tiden uden trafik, den typiske tid for klokkeslættet og det øjeblik, de blev beregnet, som attributter.
- **Forsinkelsen** er rejsetiden minus tiden på en fri vej - hvad der end spærrer på vejen. TomToms egen `trafficDelayInSeconds` tæller kun køer, og vejarbejde i sneglefart koster minutter, den ikke tæller.
- På [kortet](../card/): rejsetiden stort under titlen, linjen under den, der siger, hvor meget der er trafik, i grøn, gul eller rød, og de strækninger af ruten, trafikken sinker, farvet langs linjen.
- Selve meldingerne følger med hver rute uden ekstra anmodning: Routing API nævner det, ruten kører igennem - en kø, vejarbejde, en spærring, et uheld - som afsnit af den, hvert med TomToms id. For de nye spørges Incident Details om resten - TomToms ordlyd, vejen, hvor strækningen begynder og slutter, siden hvornår og indtil hvornår - fem meldinger pr. anmodning, og svaret gemmes, så en kø, der står i en time, slås op én gang og ikke ved hver forespørgsel. Indtil dens opslag er kommet, viser en melding det, afsnittet siger. Kun meldinger, posten viser, slås op - en type, der er slået fra, en kø under **Kø fra denne forsinkelse** eller en melding på sortlisten koster ingen - og **Slå meldingernes detaljer op** slår opslagene fra eller spreder dem.

## Anbefalet til en pendlertur

Én rute derhen og vejen tilbage, hver med sine egne timer - 06:00 til 09:00 på hverdage for vejen til arbejde, 15:00 til 19:00 for vejen hjem - forespurgt hvert 15. minut. Inden for de timer er hver forespørgsel én Routing-anmodning plus én Incident Details-anmodning pr. fem meldinger, der er nye; uden for dem slet ingen.
