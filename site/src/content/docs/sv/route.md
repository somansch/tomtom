---
title: "Rutt"
description: "En rutt som TomTom räknar ut på nytt vid varje hämtning, med stundens trafik: dess fält, dess sensorer och vad den kostar."
---

En rutt som TomTom räknar ut från en start, ett mål och valfria viapunkter - och räknar ut på nytt vid varje hämtning, med stundens trafik: vägen som är snabbast just nu, hur lång tid den tar, hur mycket av det som är fördröjning, och rapporterna på just den vägen. Varje ände är en zon, en punkt på kartan eller en adress; en adress slås upp genom TomToms geokodare och visas för dig innan den används.

## Fälten

| Fält | Beskrivning |
|---|---|
| **Skapa också vägen tillbaka** | En andra post, mål till start, uträknad i den riktningen - på en motorväg är vägen tillbaka den andra körbanan, och en kö på den ena är ingen på den andra. **Namn på vägen tillbaka** ger den dess namn; ”Hem” och ”Jobbet”, till exempel. Erbjuds bara medan en rutt läggs till. |
| **Dagar rutten hålls uppdaterad**, **Från**, **Till** | När rutten över huvud taget hämtas. Utanför de timmarna hämtas inget - varken rutten eller rapporterna - förrän åtgärden `tomtom.refresh` begär det. Varje dag och samma tid i båda ändar betyder alltid; ett spann över midnatt fortsätter in i nästa dygn. Vägen tillbaka har egna timmar i samma formulär, eftersom den körs vid en annan tid på dygnet. |
| **Slå upp rapporternas detaljer** | Om Incident Details ska frågas om resten av en ny rapport: hela sträckan, var den börjar och slutar, vägnumren, TomToms formulering och dess tider - en förfrågan per fem nya rapporter. På som standard. Av kostar rutten ingen Incident Details-förfrågan alls, och dess rapporter visar det som rutten själv anger: typ, plats och fördröjning. |
| **Minuter mellan detaljuppslagningar** | Hur ofta detaljerna efterfrågas, oberoende av hur ofta rutten hämtas. Tomt - standard - är vid varje hämtning. Med 30 visas en ny rapport genast så som rutten anger den, och dess detaljer följer inom en halvtimme: flera rapporter i en förfrågan, och ingen för en kö som hunnit försvinna igen under tiden. |

Själva rutten tunnas ut till några hundra punkter och sparas med posten, och ersätts av stundens rutt vid varje hämtning. När den snabbaste vägen blir en annan utlöser posten en `tomtom_route_changed`-händelse.

## Vad en rutt tillför

En live-rutt ger mer än sina rapporter:

- Tre sensorer till: **Restid**, **Trafikfördröjning** och **Ruttlängd**, i minuter och kilometer, med tiden utan trafik, den typiska tiden för timmen och ögonblicket då de beräknades som attribut.
- **Fördröjningen** är restiden minus tiden på fri väg - vad det än är som står i vägen. TomToms eget `trafficDelayInSeconds` räknar bara köer, och ett vägarbete i krypfart kostar minuter som det inte räknar.
- På [kortet](../card/): restiden stort under titeln, raden under som säger hur mycket som är trafik i grönt, gult eller rött, och de sträckor av rutten som trafiken saktar ner, färgade längs linjen.
- Själva rapporterna följer med varje rutt, utan extra förfrågan: Routing API anger vad rutten går igenom - en kö, ett vägarbete, en avstängning, en olycka - som avsnitt av den, vart och ett med TomToms id. För de nya frågas Incident Details om resten - TomToms formulering, vägen, var sträckan börjar och slutar, sedan när och till när - fem rapporter per förfrågan, och svaret behålls, så en kö som står i en timme slås upp en gång och inte vid varje hämtning. Tills dess uppslagning har gjorts visar en rapport det som avsnittet säger. Bara rapporter som posten visar slås upp - en avstängd typ, en kö under **Kö från den här fördröjningen** eller en svartlistad rapport kostar ingen - och **Slå upp rapporternas detaljer** stänger av uppslagningarna eller glesar ut dem.

## Rekommenderat för en pendling

En rutt dit och vägen tillbaka, var och en med egna timmar - 06:00 till 09:00 på vardagar för vägen till jobbet, 15:00 till 19:00 för vägen hem - hämtade var 15:e minut. Inom de timmarna är varje hämtning en Routing-förfrågan, plus en Incident Details-förfrågan per fem rapporter som är nya; utanför dem ingen alls.
