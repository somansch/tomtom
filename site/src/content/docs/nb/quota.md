---
title: "Kvote"
description: "Hva hver henting koster, hvordan integrasjonen teller, når den varsler, og hva som skjer når en kvote er brukt opp."
---

TomToms gratiskvote er et antall forespørsler per API per måned. Integrasjonen teller hver forespørsel den sender, varsler før månedens forespørsler tar slutt, kan begrense hva en dag bruker, og holder hver oppføring i gang når et API ikke har noen igjen.

## Hva en henting koster

| API | Brukes til | Gratis per måned |
|---|---|---|
| Traffic Incident Details | meldingene i et område eller rundt en sporer: én forespørsel per henting, én til per 10 000 km² av søket. På en rute én per fem nye meldinger, spurt én gang | **2500** |
| Routing | en liverute og meldingene på den: én forespørsel per henting innenfor timene dens; i kortets planlegger én for forhåndsvisningen og én når den lagres (to med returen) | 20 000 |
| Search (Geocoding) | adressene en rute settes opp med; det ene oppslaget som kontrollerer nøkkelen | 20 000 |
| Search API | forslagene mens en adresse skrives i kortets planlegger: én forespørsel per pause (fra tre bokstaver) | **2500** |
| Traffic Flow raster tiles | flyten på kortets kart: noen få per utsnitt, hentet på nytt ved hver henting av oppføringen mens noen ser på | 200 000 |

De 2500 til Incident Details er tallet å planlegge etter: det er omtrent tre hentinger i timen over alle oppføringene i installasjonen. Med standarden på en time bruker et område omtrent 720 i måneden; en liverute bare det de nye meldingene koster, siden selve meldingene kommer med Routing-forespørselen. Hvert skjema sier hva oppføringen koster. Hva TomTom tar betalt utover gratiskvoten, står på [prissiden](https://developer.tomtom.com/pricing).

Dette holder antallet nede:

- **Et lengre oppdateringsintervall** på et område eller en sporer: hver henting er én Incident Details-forespørsel. Med **0** hentes oppføringen bare når handlingen `tomtom.refresh` ber om det.
- **Dager og timer på en rute**: utenfor dem hentes ingenting.
- **Slå opp meldingenes detaljer** av på en rute, eller **Minutter mellom detaljoppslag** under den – se [Rute (start/destinasjon)](../route/).
- **Trafikkflyten på færre kort**: flisene har sin egen kvote.

## Holde tellingen

Hver oppføring har en sensor **TomTom-forespørsler denne måneden**, med antallet per API som attributter, og én sensor per API ved siden av. Enheten **TomTom Generelt** har det samme for alle oppføringer sammen, så månedens forbruk står på enhetssiden og i historikken – se [Entitetene som opprettes](../entities/). De teller det denne integrasjonen spør om: en nøkkel som også brukes andre steder, står høyere hos TomTom.

![Diagnosesensorene til TomTom Generelt: alle forespørsler denne måneden, én teller per API med blitzer.de og flytflisene, Lufop i dag, og Kvote i fare som viser OK](../../../assets/docs/tomtom-quota-check.png)

## Varselet før månedens kvote tar slutt

Fra og med den åttende dagen i måneden framskrives antallet for hvert API til månedens slutt i tempoet så langt, med månedens egen lengde. Varselet kommer i to trinn, hvert som en reparasjon under **Innstillinger → System → Reparasjoner** som oppgir API-et og tallene – «14200 av 20000 gratis Routing-forespørsler etter 18 dager; i dette tempoet omtrent 24500 ved månedens slutt»:

| Trinn | Når | Reparasjon |
|---|---|---|
| Første | Framskrivningen når en andel av gratiskvoten – 80 % hvis ikke noe annet er satt. | **Månedens Routing-forespørsler blir få** |
| Andre | Framskrivningen når hele kvoten. | **Routing-kvoten rekker ikke ut måneden** |

Begge forsvinner av seg selv når tempoet synker, og med den nye måneden. Sensoren **Kvote i fare** på TomTom Generelt er på gjennom begge, for en automasjon som sender det videre, og framskrivningen står på hver sensor per API som `projected_month`.

## Dagsgrensen for Incident Details

Et varsel stopper ingenting; det gjør dagsgrensen. **Incident Details-forespørsler per dag, høyst** teller alle oppføringer sammen fra midnatt til midnatt UTC. Når den er nådd, sendes ingen Incident Details-forespørsel før neste dag – med den virkningen [en oppbrukt kvote](#når-en-kvote-er-brukt-opp) har – og reparasjonen **Dagens Incident Details-forespørsler er brukt opp** oppgir antallet, grensen og når den opphører i din tidssone. **Kvote i fare** er på i mellomtiden.

**80** hvis ikke noe annet er satt, noe som får de 2500 til å vare måneden ut; **0** er ingen grense. Ett enkelt område som hentes hvert 15. minutt, er 96 om dagen: forleng intervallet, eller hev tallet.

## Når en kvote er brukt opp

TomTom teller per API og svarer *insufficient funds* for det som ikke har noen forespørsler igjen, mens de andre fortsetter å svare. Det er ikke en avvist nøkkel: integrasjonen oppretter reparasjonen **TomTom har ingen Incident Details-forespørsler igjen**, med API-et og månedens antall, og hver oppføring går videre på det den fortsatt får.

| Oppføring | Uten Incident Details |
|---|---|
| Område, sporer | Ingen TomTom-meldinger. Fotoboksene fra de andre kildene og trafikkflyten blir værende. |
| Rute | Ruten, reisetiden og meldingene blir værende. Nye meldinger kommer slik selve ruten oppgir dem – type, sted og forsinkelse – uten hele strekningen, veinumrene, TomToms ordlyd og tidspunktene. |

- Oppføringens sensor **Meldinger** har `incident_details_ok: false` så lenge det varer, og [kortet](../card/) sier det over listen.
- API-et blir spurt igjen med den neste forespørselen som finnes for det, tidligst en time etter avvisningen. Reparasjonen forsvinner med det første svaret, og meldinger som kommer tilbake med det, varsles ikke som nye.
- Uten Routing kan en rute ikke beregnes: hentingen mislykkes – se [når en forespørsel mislykkes](#når-en-forespørsel-mislykkes).

![Kortet på en rute fra Marietta til sentrum av Atlanta med reisetiden, kartet og en melding om veiarbeid, og over listen linjen: Nye meldinger kommer uten detaljer: Incident Details-forespørslene er brukt opp inntil videre](../../../assets/docs/tomtom-card-quota-reached.png)

## Kvoteinnstillinger

**TomTom Innstillinger → Konfigurer → Kvotevarsel** har to seksjoner, begge sammenfoldet til de åpnes:

| Seksjon | Felt | Standard | Hva det gjør |
|---|---|---|---|
| **TomTom** | **Varsle når månedens forespørsler blir få eller ikke rekker** | på | Begge trinnene av [månedens varsel](#varselet-før-månedens-kvote-tar-slutt). |
| **TomTom** | **Varsle fra denne andelen av månedens forespørsler** | 80 % | Hvor det første trinnet begynner; ved 100 % er de to trinnene ett. En installasjon fra før 1.1.0 beholder de 100 % den hadde. |
| **TomTom** | **Incident Details-forespørsler per dag, høyst** | 80 | [Dagsgrensen](#dagsgrensen-for-incident-details); 0 er ingen grense. |
| **Lufop** | **Varsle når dagens forespørsler begynner å ta slutt eller er brukt opp** | på | Det samme for Lufops dag – se [Datakilder](../data-sources/). |
| **Lufop** | **Varsle fra denne andelen av dagens forespørsler** | 80 % | Hvor Lufops første trinn begynner; det andre kommer når alle dagens forespørsler er brukt. |

Bryterne gjelder varslene. En kvote TomTom sier er brukt opp, og en dagsgrense som er nådd, meldes uansett hva de er satt til.

## Når en forespørsel mislykkes

En forespørsel TomTom avviser, gjør at hentingen mislykkes der oppføringen ikke klarer seg uten den – en nøkkel som har sluttet å virke, eller en rute uten Routing-forespørsler igjen. Tre mislykkede hentinger på rad oppretter en reparasjon under **Innstillinger → System → Reparasjoner** som oppgir årsaken.

TomTom begrenser også en gratis nøkkel til fem forespørsler i sekundet, over alle API-er. Integrasjonen holder hver forespørsel i installasjonen bak én port, fire i sekundet og høyst fire underveis samtidig, så en omstart som starter alle oppføringer på én gang, holder seg innenfor.
