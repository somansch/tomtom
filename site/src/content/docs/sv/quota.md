---
title: "Kvot"
description: "Vad varje hämtning kostar, hur integrationen räknar, när den varnar, och vad som händer när en kvot är förbrukad."
---

TomToms kostnadsfria nivå är ett antal förfrågningar per API och månad. Integrationen räknar varje förfrågan den skickar, varnar innan månadens förfrågningar tar slut, kan begränsa vad en dag förbrukar, och håller varje post igång när ett API inte har några kvar.

## Vad en hämtning kostar

| API | Används för | Gratis per månad |
|---|---|---|
| Traffic Incident Details | ett områdes eller en spårares rapporter: en förfrågan per hämtning, en till per 10 000 km² sökyta. På en rutt en per fem nya rapporter, efterfrågade en gång | **2 500** |
| Routing | en live-rutt och rapporterna på den: en förfrågan per hämtning inom dess timmar; i kortets planerare en för förhandsvisningen och en när den sparas (två med vägen tillbaka) | 20 000 |
| Search (Geocoding) | adresserna en rutt ställs in med; den enda uppslagningen som kontrollerar nyckeln | 20 000 |
| Search API | förslagen medan en adress skrivs i kortets planerare: en förfrågan per paus (från tre bokstäver) | **2 500** |
| Traffic Flow raster tiles | flödet på kortets karta: några per vy, hämtade på nytt vid varje hämtning av posten medan någon tittar | 200 000 |

De 2 500 för Incident Details är talet att planera efter: det är omkring tre hämtningar i timmen över alla poster i installationen. Med standardtimmen förbrukar ett område omkring 720 i månaden; en live-rutt bara det som dess nya rapporter kostar, eftersom själva rapporterna följer med Routing-förfrågan. Varje formulär säger vad dess post kostar. Vad TomTom tar betalt utöver den kostnadsfria nivån står på dess [prissida](https://developer.tomtom.com/pricing).

Det som håller antalet nere:

- **Ett längre uppdateringsintervall** på ett område eller en spårare: varje hämtning är en Incident Details-förfrågan. Med **0** hämtas posten bara när åtgärden `tomtom.refresh` begär det.
- **Dagar och timmar på en rutt**: utanför dem hämtas inget.
- **Slå upp rapporternas detaljer** av på en rutt, eller **Minuter mellan detaljuppslagningar** under den - se [Rutt (start/mål)](../route/).
- **Trafikflödet på färre kort**: dess rutor har en egen kvot.

## Hålla räkningen

Varje post har en sensor **TomTom-förfrågningar den här månaden**, med antalet per API som attribut, och en sensor per API bredvid. Enheten **TomTom Allmänt** har detsamma för alla poster tillsammans, så månadens förbrukning finns på enhetssidan och i historiken - se [Skapade entiteter](../entities/). De räknar vad den här integrationen frågar efter: en nyckel som också används på annat håll står högre hos TomTom.

![Diagnossensorerna på TomTom Allmänt: alla förfrågningar den här månaden, en räknare per API med blitzer.de och flödesrutorna, Lufop i dag, och Kvot i fara som visar OK](../../../assets/docs/tomtom-quota-check.png)

## Varningen innan månadens kvot tar slut

Från månadens åttonde dag räknas varje API:s antal fram till månadens slut i den takt som hållits hittills, med månadens egen längd. Varningen kommer i två steg, vart och ett som en reparation under **Inställningar → System → Lagningar** som anger API:et och siffrorna - ”14200 av 20000 kostnadsfria Routing-anrop efter 18 dagar; i den här takten ungefär 24500 vid månadens slut”:

| Steg | När | Reparation |
|---|---|---|
| Första | Prognosen når en andel av den kostnadsfria kvoten - 80 % om inget annat är inställt. | **Månadens Routing-anrop börjar ta slut** |
| Andra | Prognosen når hela kvoten. | **Routing-kvoten räcker inte månaden ut** |

Båda försvinner av sig själva när takten sjunker, och med den nya månaden. Sensorn **Kvot i fara** på TomTom Allmänt är på under båda, för en automation som skickar det vidare, och prognosen finns på varje API-sensor som `projected_month`.

## Dagsgränsen för Incident Details

En varning stoppar inget; det gör dagsgränsen. **Incident Details-förfrågningar per dag, högst** räknar alla poster tillsammans från midnatt till midnatt UTC. När den är nådd skickas ingen Incident Details-förfrågan förrän nästa dag - med samma effekt som [en förbrukad kvot](#när-en-kvot-är-förbrukad) har - och reparationen **Dagens Incident Details-förfrågningar är förbrukade** anger antalet, gränsen och tiden då den upphör i din tidszon. **Kvot i fara** är på under tiden.

**80** om inget annat är inställt, vilket får de 2 500 att räcka månaden ut; **0** är ingen gräns. Ett enda område som hämtas var 15:e minut är 96 per dag: förläng dess intervall, eller höj talet.

## När en kvot är förbrukad

TomTom räknar per API, och besvarar det API som inte har några förfrågningar kvar med *insufficient funds* medan de andra fortsätter att svara. Det är inte en avvisad nyckel: integrationen skapar reparationen **TomTom har inga Incident Details-förfrågningar kvar**, med API:et och månadens antal, och varje post fortsätter med det den fortfarande får.

| Post | Utan Incident Details |
|---|---|
| Område, spårare | Inga TomTom-rapporter. De ytterligare källornas fartkameror och trafikflödet finns kvar. |
| Rutt | Rutten, dess restid och dess rapporter finns kvar. Nya rapporter kommer så som rutten själv anger dem - typ, plats och fördröjning - utan hela sträckan, vägnumren, TomToms formulering och dess tider. |

- Postens sensor **Rapporter** visar `incident_details_ok: false` så länge, och [kortet](../card/) säger det ovanför sin lista.
- API:et tillfrågas igen med nästa förfrågan som finns till det, tidigast en timme efter avvisningen. Reparationen försvinner med det första svaret, och rapporter som kommer tillbaka med det meddelas inte som nya.
- Utan Routing kan en rutt inte räknas ut: dess hämtning misslyckas - se [när en förfrågan misslyckas](#när-en-förfrågan-misslyckas).

![Kortet på en rutt från Marietta till Downtown Atlanta med sin restid, sin karta och en rapport om vägarbete, och ovanför listan raden: Nya rapporter kommer utan detaljer: Incident Details-förfrågningarna är förbrukade för tillfället](../../../assets/docs/tomtom-card-quota-reached.png)

## Kvotinställningar

**TomTom Inställningar → Konfigurera → Kvotvarning** har två avsnitt, båda hopfällda tills de öppnas:

| Avsnitt | Fält | Standard | Vad det gör |
|---|---|---|---|
| **TomTom** | **Varna när månadens anrop börjar ta slut eller inte räcker** | på | Båda stegen i [månadens varning](#varningen-innan-månadens-kvot-tar-slut). |
| **TomTom** | **Varna från den här andelen av månadens anrop** | 80 % | Var det första steget börjar; vid 100 % är de två stegen ett. En installation från före 1.1.0 behåller de 100 % den hade. |
| **TomTom** | **Incident Details-förfrågningar per dag, högst** | 80 | [Dagsgränsen](#dagsgränsen-för-incident-details); 0 är ingen gräns. |
| **Lufop** | **Varna när dagens förfrågningar börjar ta slut eller är slut** | på | Detsamma för Lufops dygn - se [Datakällor](../data-sources/). |
| **Lufop** | **Varna från den här andelen av dagens förfrågningar** | 80 % | Var Lufops första steg börjar; det andra kommer när dagens alla förfrågningar är använda. |

Omkopplarna gäller varningarna. En kvot som TomTom kallar förbrukad och en dagsgräns som är nådd rapporteras vad de än säger.

## När en förfrågan misslyckas

En förfrågan som TomTom avvisar gör att hämtningen misslyckas där posten inte klarar sig utan den - en nyckel som slutat fungera, eller en rutt utan Routing-förfrågningar kvar. Tre misslyckade hämtningar i rad skapar en reparation under **Inställningar → System → Lagningar** som anger orsaken.

TomTom begränsar också en gratis nyckel till fem förfrågningar per sekund, över alla API:er. Integrationen håller varje förfrågan i installationen bakom en och samma spärr, fyra per sekund och högst fyra pågående, så en omstart som startar varje post på en gång håller sig inom gränsen.
