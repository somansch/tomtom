---
title: "Område og enhedssporing"
description: "Felterne for et område og for en enhedssporing: midtpunkt, radius, typer af melding, grænser og opdateringsintervallet."
---

Et område er et midtpunkt plus en radius; en tracker er den samme cirkel om det sted, hvor en enhed er. Begge sættes op på samme måde.

## Område (radius)

| Felt | Beskrivelse |
|---|---|
| **Visningsnavn** | Frit valgt navn til denne post. Det navngiver postens enhed og gennem den hvert entitets-id (`sensor.home_reports`). Det er også attributten `area` på hver entitet. Det er uden risiko at omdøbe senere: entiteterne identificeres ved posten, ikke ved dens navn. |
| **Område** | Træk landkortet til det ønskede midtpunkt, og tilpas så radiuscirklen. Alt indenfor meldes, afhængigt af kontakterne under **Meldinger**. Op til **50 km** - den største boks, TomTom svarer på i én anmodning, er 10.000 km², hvilket er et kvadrat på 100 km på hver led. |
| **Meldinger** | En liste på tretten, én pr. type - se [Typer af melding](../kinds/). Alle er valgt som standard. |
| **Kun meldinger, TomTom er sikker på** | TomTom vurderer hver melding som `certain`, `probable`, `risk_of` eller `improbable`: en kø målt fra kørende biler er sikker, et vejarbejde fra en vejmyndighed sandsynligt, en enkelt bilists melding en risiko. Slået til - standarden - beholdes de to første. Slået fra kommer de usikre også med. |
| **Kø fra denne forsinkelse** | En kø meldes, når den forsinkelse, TomTom måler for den, når så mange minutter. Standard **0**: hver kø, også en på få sekunder; 5 beholder dem, der er en omvej værd. En kø, TomTom ikke sender forsinkelse for, tæller som ingen. |
| **Antal meldinger** | Øvre grænse for, hvor mange meldinger der følges som entiteter på én gang, nærmeste først. Standard 20. En bymidte har hundredvis af små spærringer; grænsen holder entitetslisten læselig. |
| **Opdateringsinterval** | Minutter mellem forespørgsler. Standard **60**, og det tal, der skal holdes øje med: hver forespørgsel er én anmodning til TomToms Incident Details, som har 2.500 gratis om måneden - se [hvad en forespørgsel koster](../quota/#hvad-en-forespørgsel-koster). **0** slår automatiske forespørgsler fra; posten opdateres så kun gennem handlingen `tomtom.refresh`. Uanset hvad der står, henter en ny post én gang med det samme, og det gør hver post også efter en genstart. |
| **Tæller som ny i** | Hvor mange minutter en melding tæller som ny, for attributten `new` på antalssensoren og NY-mærket på kortet. Standard 60. **0** slår markeringen fra. Findes også på postens enhedsside som en talentitet. |
| **Kun disse veje** | Kommaseparerede vejnumre, `A8, A99, B2`. Kun meldinger, TomTom fører under et af dem, beholdes - f.eks. motorvejene på en pendlertur uden hver sidevej langs den. Sammenlignes uden hensyn til store/små bogstaver og mellemrum. Tomt beholder hver vej. |
| **Sortliste** | Kommaseparerede hændelses-id'er, der udelades. TomToms egne apps viser aldrig et id; det er attributten `id` på en meldings entitet - eller `short_id`, dens ende efter den sidste bindestreg - i entitetens detaljer. |

## Enhedssporing (radius)

Den samme cirkel som et områdes, om det sted, hvor en enhedssporing er ved hver forespørgsel. Kun sporinger, der i øjeblikket melder koordinater, tilbydes: en, der kun kender hjemme og ude, har ingen position at lægge en cirkel om.

| Felt | Beskrivelse |
|---|---|
| **Enhedssporing** | Den sporing, der skal følges. |
| **Radius (meter)** | Hvor stor en cirkel der skal søges i om den, 50 til 50.000 m. Standard 1000. |

Alt andet er områdets formular, felt for felt. En tracker uden position får forespørgslen til at fejle - entiteterne bliver utilgængelige i stedet for at melde en cirkel om ingenting - og tre fejlede forespørgsler i træk udløser en reparation, der nævner årsagen.
