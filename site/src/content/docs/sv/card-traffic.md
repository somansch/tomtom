---
title: "Trafikflöde"
description: "TomToms trafikflöde på kortets karta: varifrån rutorna kommer, vad de kostar och hur de ritas."
---

**Visa trafikflödet** under omkopplaren för kartan - på som standard - lägger TomToms flödesrutor över kartan: varje väg färgad efter hur trafiken rör sig på den, från grönt via gult och rött till mörkrött. Rutorna levereras via integrationen - nyckeln når aldrig webbläsaren - och hämtas av kartan för den vy den visar, på nytt varje gång postens hämtning kommer in, så flödet är lika gammalt som rapporterna bredvid det; inte alls medan ingen tittar. Integrationen behåller en ruta i två minuter, så två kort med samma vy delar på en hämtning. Varje ruta räknas på posten som kortet visade - dess sensor **Flödesrutor den här månaden** - och på TomTom Allmänt; en gratis nyckel har 200 000 av dem i månaden, och en dashboard som är öppen hela dagen använder några hundra.

## Färgsättning och knapp

**Layout → Karta** väljer färgsättningen - TomToms standard visar stockning där trafiken över huvud taget rör sig; de andra lägger till de fria vägarna i grönt, visar absolut hastighet eller fördröjningen - och hur täckande rutorna ritas. Med alternativet på visar eller döljer en knapp **Trafik** bredvid uppdateringsknappen - och en under titeln i minimalformatets popup - flödet för stunden, fylld medan flödet visas; **Visa knappen Trafik** under **Allmänt** tar bort den och låter flödet ritas, och **Layout → Knappen Trafik** ställer in dess symbol, dess färger, dess bakgrund och dess teckensnitt, som uppdateringsknappens block gör. Fungerar på båda Home Assistants kartmotorer.
