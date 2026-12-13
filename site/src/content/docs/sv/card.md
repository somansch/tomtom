---
title: "TomTom-kortet"
description: "Kortet som följer med integrationen: att lägga till det, dess tre format och vad det kan."
---

Integrationens eget kort. En lista som svarar på ”vad finns på min väg just nu”, per post: varje rapport TomTom har för den, närmast först, med en karta ovanför som antingen kan spegla listan eller styra den - och, på en live-rutt, hur lång tid vägen tar just nu.

Det följer med integrationen. Det finns inget att ladda ner, inget att kopiera till `www` och inget att registrera som dashboardresurs: kortet finns där, under **TomTom** i kortväljaren. Resursen som dyker upp under **Inställningar → Kontrollpaneler → Resurser** är integrationens egen.

Allt det ritar finns redan i gränssnittets egna tillstånd: rapporterna är `geo_location`-entiteter, postnamnen och deras sökläge kommer från enhetsregistret, ögonblicket för ”senast uppdaterad” och restiden från postens sensor **Rapporter**, och vad som fortfarande räknas som nytt från postens eget tidsfönster. Avstånd visas i km eller miles, enligt [TomTom Inställningar](../setup/#tomtom-inställningar) eller enhetssystemet i din Home Assistant, och tal, tider och datum skrivs så som din profil säger - dess tal-, tids- och datumformat och dess tidszon.

Du kan prova kortet, med dess redigerare, på den här webbplatsens [startsida](../../#playground).

## Lägga till det

- **Lägg till kort → TomTom.** Utan någon vald post erbjuder kortet varje konfigurerad i en egen meny.
- **Kortväljarens flik ”Efter entitet”.** Välj valfri rapport, valfritt antal eller tidsfönster så erbjuds kortet för det, redan låst till posten som entiteten hör till.

## Format

`layout`, den första inställningen i redigeraren. Bilden visar alla tre, på en rutt i Atlanta:

![TomTom-kortet i sina tre format på en rutt från Marietta till Downtown Atlanta: stående och liggande med restiden, trafikfördröjningen, trafikflödet på kartan och längs rutten, olyckan och köerna på vägen, raden med typer och Google Maps-knappen, och det enradiga minimalformatet](../../../assets/docs/tomtom-card-overview.png)

| Värde | Vad det är |
|---|---|
| `portrait` | Kartan ovanför, listan nedanför. Standard. |
| `landscape` | Karta och lista sida vid sida. |
| `minimal` | En rad med upp till fyra delar - allt posten rapporterar, vad av det som fortfarande är nytt, vad köerna bland det kostar, och på en live-rutt hur lång tid den tar just nu, färgat efter dess fördröjning - där var och en öppnar popupen med det den räknade. |

## Vad det kan

- **Välj posten på kortet**, eller lås det till en.
- **Visa hur lång tid en live-rutt tar just nu.** Restiden står stort under titeln, och raden under säger hur mycket av den som är trafik, i grönt, gult eller rött efter trösklar du väljer.
- **En karta som svarar på listan.** Ett klick på en post kan centrera kartan på den rapporten.
- **Rita en rutt på kartan**, under rapporterna, anpassad till vyn när kortet först ritar den; på en ruttpost är varje avstånd vägen längs rutten från dess start, så listan läses i körordning.
- **Rita vägsträckan som varje rapport omfattar**, som ett band under dess symbol i färgen för dess typ: mörkrött för en avstängd väg, med vita streck längs mitten; orange för vägarbete och ett avstängt körfält; rött för en kö; bärnsten för allt annat. Symbolen på kartan och den i början av rapportens rad har också den färgen, så listan läses som kartan.
- **Egen symbol och färg per typ av rapport**, under **Layout → Allmänt → Typer av rapport** - på kartans markör, bandet längs vägen, listan och raden. Tomt behåller integrationens symbol och färgerna ovan.
- **En rad med typerna på kartan**, mellan karta och lista, en symbol per typ på kartan med hur många de är; ett klick döljer den typen på kartan och i listan, ett andra tar tillbaka den - den här webbläsaren kommer ihåg det för det här kortet.
- **Ett klick på en rapport öppnar dess sida.** **Klick på kartan öppnar rapporten**, bland kartans inställningar, gör att ett klick på en symbol öppnar en blitzer.de-rapport på blitzer.de:s karta och en TomTom-rapport i TomToms ruttplanerare, inzoomad på dess sträcka. Lufop har ingen sida för en fartkamera.
- **Behåll kartan när inget rapporteras**, anpassad till cirkeln posten söker i eller till dess rutt.
- **Ett eget karttema.** **Kartans tema** under **Layout → Karta** ritar kartan ljus eller mörk oavsett dashboardens tema - till exempel en ljus karta på en mörk dashboard; **Automatiskt** följer Home Assistants tema.
- **Öppna posten i Google Maps.** **Visa Google Maps-knappen** under **Inställningar → Allmänt** sätter Googles nål uppe till höger på kartan, och på kartan i minimalformatets popup. Ett klick öppnar en rutt med sin start, sina stopp och sitt mål i Googles ruttplanerare, och ett område eller en spårare vid sin mittpunkt, i en ny flik. Av som standard.
- **Visa trafikflödet.** TomToms egen färgsättning av vägarna, lagd över kartan medan kortet är synligt. Se [Trafikflöde](../card-traffic/).
- **Listan följer kartan.** Kartan visar varje rapport i posten; listan visar dem i den synliga delen av den - panorera eller zooma, så följer listan med. **Listan följer kartan** under **Innehåll** stänger av det, och listan visar alla. Varje rapports symbol står på sin punkt, och det gör även en grupps bubbla - inte på en spets under den - så det går att läsa av på kartan var en rapport är.
- **Planera en rutt på kortet**, med start, stopp och mål, och spara den som en post. Se [Planera en rutt](../card-planner/).
- **Sortera efter avstånd, nyast eller äldst.** **Mät avstånd från postens mittpunkt, från kartan, eller från en person eller zon.**
- **Markera det som är nytt**, efter postens egna tidsfönster, med ett märke som begränsar kortet till de nya rapporterna.
- **Säg vad köerna kostar**: ett rött märke bredvid NY-märket summerar fördröjningen för varje rapport som har en, och begränsar kortet till de rapporterna när du klickar på det.
- **Fäll ihop en lång lista**, **uppdatera på begäran** med en knapp som också säger hur länge sedan posten senast hämtades, och **en tryckåtgärd i minimalformatet**.
- **Säg till när något saknas.** En rad ovanför listan, och ovanför popupens, medan postens senaste uppdatering misslyckades och det som visas är från tidigare, medan ett område eller en spårare är utan TomTom-rapporter för att inga Incident Details-förfrågningar är kvar, och medan en rutts nya rapporter kommer utan sina detaljer.

![Google Maps-knappen uppe till höger på kartan över en rutt från Elizabeth förbi Newark och Clifton till Paterson, New Jersey, med hjälptexten Open in Google Maps](../../../assets/docs/tomtom-card-google-maps.png)
