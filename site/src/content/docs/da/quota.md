---
title: "Kvote"
description: "Hvad hver forespørgsel koster, hvordan integrationen tæller, hvornår den advarer, og hvad der sker, når en kvote er brugt op."
---

TomToms gratis kvote er et antal anmodninger pr. API pr. måned. Integrationen tæller hver anmodning, den sender, advarer, før månedens anmodninger slipper op, kan begrænse, hvad en dag bruger, og holder hver post kørende, når et API ikke har flere tilbage.

## Hvad en forespørgsel koster

| API | Bruges til | Gratis pr. måned |
|---|---|---|
| Traffic Incident Details | et områdes eller en trackers meldinger: én anmodning pr. forespørgsel, én mere pr. 10.000 km² af søgningen. På en rute én pr. fem nye meldinger, spurgt én gang | **2.500** |
| Routing | en live rute og meldingerne på den: én anmodning pr. forespørgsel inden for dens timer; i kortets planlægger én til forhåndsvisningen og én, når den gemmes (to med vejen tilbage) | 20.000 |
| Search (Geocoding) | de adresser, en rute sættes op med; det ene opslag, der kontrollerer nøglen | 20.000 |
| Search API | forslagene, mens en adresse skrives i kortets planlægger: én anmodning pr. pause (fra tre bogstaver) | **2.500** |
| Traffic Flow raster tiles | flowet på kortets landkort: nogle få pr. udsnit, hentet igen ved hver af postens forespørgsler, mens nogen kigger | 200.000 |

Incident Details' 2.500 er dem, du skal planlægge efter: det er omkring tre forespørgsler i timen på tværs af alle poster i installationen. Med standardtimen bruger et område omkring 720 om måneden; en live rute kun det, dens nye meldinger koster, da selve meldingerne følger med Routing-anmodningen. Hver formular siger, hvad dens post koster. Hvad TomTom opkræver ud over den gratis kvote, står på dets [prisside](https://developer.tomtom.com/pricing).

Det holder antallet nede:

- **Et længere opdateringsinterval** på et område eller en tracker: hver forespørgsel er én Incident Details-anmodning. Med **0** hentes posten kun, når handlingen `tomtom.refresh` beder om det.
- **Dage og timer på en rute**: uden for dem hentes intet.
- **Slå meldingernes detaljer op** slået fra på en rute, eller **Minutter mellem detaljeopslag** under den - se [Rute (start/destination)](../route/).
- **Trafikflowet på færre kort**: dets fliser har deres egen kvote.

## Hold regnskab

Hver post har en sensor **TomTom-anmodninger denne måned**, med antallet pr. API som attributter, og én sensor pr. API ved siden af. Enheden **TomTom Generelt** har det samme for alle poster tilsammen, så månedens forbrug står på enhedssiden og i historikken - se [Oprettede entiteter](../entities/). De tæller det, denne integration spørger om: en nøgle, der også bruges andre steder, står højere hos TomTom.

![Diagnosesensorerne på TomTom Generelt: alle anmodninger denne måned, én tæller pr. API med blitzer.de og flowfliserne, Lufop i dag og Kvote i fare, der viser OK](../../../assets/docs/tomtom-quota-check.png)

## Advarslen, før en måned slipper op

Fra månedens ottende dag fremskrives hvert API's antal til månedens slutning i tempoet indtil nu, med månedens egen længde. Advarslen kommer i to trin, hver som en reparation under **Indstillinger → System → Reparationer**, der nævner API'et og tallene - "14200 af 20000 gratis Routing-forespørgsler efter 18 dage; i dette tempo omkring 24500 ved månedens udgang":

| Trin | Hvornår | Reparation |
|---|---|---|
| Første | Fremskrivningen når en andel af den gratis kvote - 80 %, medmindre andet er sat. | **Månedens Routing-forespørgsler bliver knappe** |
| Andet | Fremskrivningen når hele kvoten. | **Routing-kvoten rækker ikke måneden ud** |

Begge forsvinder af sig selv, når tempoet falder, og med den nye måned. Sensoren **Kvote i fare** på TomTom Generelt er slået til under begge, til en automatisering, der sender det videre, og fremskrivningen findes på hver sensor pr. API som `projected_month`.

## Dagens grænse for Incident Details

En advarsel stopper ikke noget; det gør dagens grænse. **Incident Details-anmodninger om dagen, højst** tæller alle poster tilsammen fra midnat til midnat UTC. Når den er nået, sendes der ingen Incident Details-anmodning før næste dag - med den virkning, [en opbrugt kvote](#når-en-kvote-er-brugt-op) har - og reparationen **Dagens Incident Details-anmodninger er brugt op** nævner antallet, grænsen og det tidspunkt, det slutter, i din tidszone. **Kvote i fare** er slået til imens.

**80**, medmindre andet er sat, hvilket får de 2.500 til at række måneden ud; **0** er ingen grænse. Et enkelt område, der forespørges hvert 15. minut, er 96 om dagen: forlæng dets interval, eller hæv tallet.

## Når en kvote er brugt op

TomTom tæller pr. API og svarer det, der ikke har flere anmodninger tilbage, med *insufficient funds*, mens de andre fortsat svarer. Det er ikke en afvist nøgle: integrationen udløser reparationen **TomTom har ingen Incident Details-anmodninger tilbage**, med API'et og månedens antal, og hver post kører videre på det, den stadig får.

| Post | Uden Incident Details |
|---|---|
| Område, tracker | Ingen TomTom-meldinger. De yderligere kilders fartkameraer og trafikflowet bliver. |
| Rute | Ruten, dens rejsetid og dens meldinger bliver. Nye meldinger kommer, som ruten selv nævner dem - art, sted og forsinkelse - uden hele strækningen, vejnumrene, TomToms ordlyd og tidspunkterne. |

- Postens sensor **Meldinger** viser `incident_details_ok: false` så længe, og [kortet](../card/) siger det over sin liste.
- API'et spørges igen med den næste anmodning, der er til det, tidligst en time efter afvisningen. Reparationen forsvinder med det første svar, og meldinger, der vender tilbage med det, annonceres ikke som nye.
- Uden Routing kan en rute ikke beregnes: dens forespørgsel fejler - se [når en anmodning fejler](#når-en-anmodning-fejler).

![Kortet på en rute fra Marietta til Downtown Atlanta med dens rejsetid, dens landkort og en melding om vejarbejde, og over listen linjen: Nye meldinger kommer uden detaljer: Incident Details-anmodningerne er brugt op indtil videre](../../../assets/docs/tomtom-card-quota-reached.png)

## Kvoteindstillinger

**TomTom Indstillinger → Konfigurér → Kvoteadvarsel** har to afsnit, begge foldet sammen, indtil de åbnes:

| Afsnit | Felt | Standard | Hvad det gør |
|---|---|---|---|
| **TomTom** | **Advar, når månedens forespørgsler bliver knappe eller ikke rækker** | til | Begge trin af [månedens advarsel](#advarslen-før-en-måned-slipper-op). |
| **TomTom** | **Advar fra denne andel af månedens forespørgsler** | 80 % | Hvor det første trin begynder; ved 100 % er de to trin ét. En installation fra før 1.1.0 beholder de 100 %, den havde. |
| **TomTom** | **Incident Details-anmodninger om dagen, højst** | 80 | [Dagens grænse](#dagens-grænse-for-incident-details); 0 er ingen grænse. |
| **Lufop** | **Advar, når dagens anmodninger er ved at slippe op eller er brugt op** | til | Det samme for Lufops dag - se [Datakilder](../data-sources/). |
| **Lufop** | **Advar fra denne andel af dagens anmodninger** | 80 % | Hvor Lufops første trin begynder; det andet kommer, når alle dagens anmodninger er brugt. |

Kontakterne gælder advarslerne. En kvote, TomTom kalder brugt op, og en daglig grænse, der er nået, meldes, uanset hvad de siger.

## Når en anmodning fejler

En anmodning, TomTom afviser, får forespørgslen til at fejle, hvor posten ikke kan undvære den - en nøgle, der er holdt op med at virke, eller en rute uden flere Routing-anmodninger. Tre fejlede forespørgsler i træk udløser en reparation under **Indstillinger → System → Reparationer**, der nævner årsagen.

TomTom begrænser også en gratis nøgle til fem anmodninger i sekundet, på tværs af alle API'er. Integrationen holder hver anmodning i installationen bag én sluse, fire i sekundet og højst fire undervejs, så en genstart, der starter alle poster på én gang, holder sig inden for den.
