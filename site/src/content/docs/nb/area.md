---
title: "Område og enhetssporer"
description: "Feltene for et område og en enhetssporer: midtpunkt, radius, typer melding, grenser og oppdateringsintervallet."
---

Et område er et midtpunkt pluss en radius; en sporer er den samme sirkelen rundt der en enhet befinner seg. Begge settes opp på samme måte.

## Område (radius)

| Felt | Beskrivelse |
|---|---|
| **Visningsnavn** | Fritt valgt navn på denne oppføringen. Det gir navn til oppføringens enhet og gjennom den til hver entitets-ID (`sensor.home_reports`). Det er også attributtet `area` på hver entitet. Du kan trygt gi nytt navn senere: entitetene identifiseres ved oppføringen, ikke ved navnet. |
| **Område** | Dra kartet til midtpunktet du vil ha, og juster så radiussirkelen. Alt innenfor blir meldt, med forbehold om bryterne under **Meldinger**. Opptil **50 km** – den største boksen TomTom svarer på i én forespørsel, er 10 000 km², altså et kvadrat med sider på 100 km. |
| **Meldinger** | En liste med tretten, én per type – se [Typer melding](../kinds/). Alle er krysset av som standard. |
| **Bare meldinger TomTom er sikker på** | TomTom vurderer hver melding som `certain`, `probable`, `risk_of` eller `improbable`: en kø målt fra biler i bevegelse er sikker, et veiarbeid fra en veimyndighet sannsynlig, én enkelt førers melding en risiko. På – standarden – beholdes de to første. Av kommer også de usikre med. |
| **Kø fra denne forsinkelsen** | En kø meldes når forsinkelsen TomTom måler for den, når så mange minutter. Standard er **0**: hver kø, også de på noen få sekunder; 5 beholder dem som er verdt en omvei. En kø TomTom ikke sender noen forsinkelse for, regnes som null. |
| **Antall meldinger** | Øvre grense for hvor mange meldinger som følges som entiteter samtidig, nærmeste først. Standard er 20. Et bysentrum har hundrevis av små stenginger; grensen holder entitetslisten leselig. |
| **Oppdateringsintervall** | Minutter mellom hentingene. Standard er **60**, og dette er tallet å holde øye med: hver henting er én forespørsel til TomToms Incident Details, som har 2500 gratis i måneden – se [hva en henting koster](../quota/#hva-en-henting-koster). **0** slår av automatisk henting; oppføringen oppdateres da bare gjennom handlingen `tomtom.refresh`. Uansett hva som står her, henter en ny oppføring én gang med det samme, og det gjør også hver oppføring etter en omstart. |
| **Regnes som ny i** | Hvor mange minutter en melding regnes som ny, for attributtet `new` på antallssensoren og NY-merket på kortet. Standard er 60. **0** slår av markeringen. Finnes også på oppføringens enhetsside, som en tallentitet. |
| **Bare disse veiene** | Veinumre atskilt med komma, `A8, A99, B2`. Bare meldinger TomTom fører på en av dem, beholdes – for eksempel motorveiene på en arbeidsvei, uten hver sidegate langs den. Sammenlignes uten hensyn til store og små bokstaver eller mellomrom. Tomt beholder alle veier. |
| **Svarteliste** | Hendelses-ID-er atskilt med komma som skal utelates. TomToms egne apper viser aldri en ID; den er attributtet `id` på meldingens entitet – eller `short_id`, slutten av den etter den siste bindestreken – i entitetens detaljer. |

## Enhetssporer (radius)

Den samme sirkelen som for et område, rundt der en enhetssporer er i øyeblikket ved hver henting. Bare sporere som melder koordinater akkurat nå, tilbys: en som ikke vet annet enn hjemme og borte, har ingen posisjon å legge en sirkel rundt.

| Felt | Beskrivelse |
|---|---|
| **Enhetssporer** | Sporeren som skal følges. |
| **Radius (meter)** | Hvor stor sirkel det skal søkes i rundt den, 50 til 50 000 m. Standard er 1000. |

Alt annet er skjemaet for et område, felt for felt. En sporer uten posisjon gjør at hentingen mislykkes – entitetene blir utilgjengelige i stedet for å melde en sirkel rundt ingenting – og tre mislykkede hentinger på rad oppretter en reparasjon som oppgir årsaken.
