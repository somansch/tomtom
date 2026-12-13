---
title: "Konfigurera"
description: "Att lägga till integrationen, dess första post, de tre söklägena och posten TomTom Inställningar."
---

Gå till **Inställningar → Enheter och tjänster**. Använd **Lägg till integration** nere till höger och sök efter ”TomTom”. Första gången är det själva konfigurationen: [API-nyckeln](../api-key/), sedan [standardvärdena för nya rutter](#tomtom-inställningar) - dagarna och timmarna, vägen tillbaka, typerna av rapport och de valfria inställningarna som varje rutt börjar med, allt möjligt att ändra senare under **TomTom Inställningar → Konfigurera** - och sedan valet: **Slutför konfigurationen**, eller **Lägg till det första området, den första spåraren eller rutten nu**.

Integrationen läggs bara till en gång. För att bevaka platser - till exempel både ”Hemma” och ”Pendling” - öppnar du ”TomTom”-rutan och använder dess egen **Lägg till post**. En post per område eller rutt, var och en med egna entiteter.

## Söklägena

När du har gett posten ett namn väljer du ett sökläge:

- **Område (radie)** - det klassiska läget: en mittpunkt plus en radiecirkel - se [Område och enhetsspårare](../area/).
- **Enhetsspårare (radie)** - samma cirkel, runt en spårare i stället för en fast punkt - se [Enhetsspårare](../area/#enhetsspårare-radie).
- **Rutt (start/mål, live med trafiken)** - rutten som TomTom räknar ut från en start, ett mål och valfria viapunkter, på nytt vid varje hämtning - se [Rutt](../route/).

Nyckeln angavs under konfigurationen, så ingen post frågar efter den; **Konfigurera** på posten **TomTom Inställningar** byter den.

## Ändra en post

Varje fält kan ändras senare. Öppna **Inställningar → Enheter och tjänster**, leta upp posten och klicka på **Konfigurera**. Nyckeln ändras på ett ställe för alla poster: **Konfigurera** på posten **TomTom Inställningar** som integrationen skapar åt sig själv.

## TomTom Inställningar

**⚙ TomTom Inställningar** är en post som konfigurationen skapar av sig själv, före något område eller någon rutt. Dess **Konfigurera** har fem saker:

- **API-nyckeln**, för alla poster - se [API-nyckeln](../api-key/).
- **Standardvärden för nya rutter** - dagarna och timmarna som en rutt hålls uppdaterad i, om vägen tillbaka skapas tillsammans med den, typerna av rapport och de valfria inställningarna som varje ny rutt börjar med, och entiteten som en rutt planerad på kortet börjar från.
- **Kvotvarning** - se [Kvot](../quota/).
- **Datakällor** - se [Datakällor](../data-sources/).
- **Avståndsenhet** - kilometer eller miles för alla poster på en gång, vad resten av Home Assistant än mäter i: rapporternas avstånd, deras `summary`, händelserna och allt på kortet. **Home Assistants enhet** är standard. Sensorn **Ruttlängd** har en egen enhet, som ändras i entitetens inställningar.

![Konfigurera på posten TomTom Inställningar: byt API-nyckel, standardvärdena för nya rutter, kvotvarningen och datakällorna](../../../assets/docs/tomtom-config.png)
