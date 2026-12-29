---
title: "Datakällor"
description: "blitzer.de och Lufop som ytterligare källor utöver TomTom: vad de lägger till, hur ofta de tillfrågas och deras gränser."
---

TomTom är den enda källa som varje post har. Ytterligare källor slås på för alla poster på en gång under **⚙ TomTom Inställningar → Konfigurera → Datakällor**, och varje post väljer fortfarande sina typer. En källa lägger bara till det som TomTom inte har, under egna typer: inget tas från den som TomTom också rapporterar, så ingen rapport står i listan två gånger.

## blitzer.de

Fartkameror och trafikkontroller, fasta och mobila, i Tyskland och dess grannländer. Ingen nyckel, inget konto. De kommer under sju typer efter vad som mäts - en fast fartkamera, en mobil, en på släp, en rödljuskamera, en sträckmätning, en avståndskontroll, en poliskontroll - var och en med en egen symbol, alla ritade i rött.

En åttonde typ ger polisens trafikmeddelanden, som blitzer.de förmedlar: ett utskrivet meddelande på tyska vid en punkt - ”A8, Salzburg - München, zwischen Tunnel Neubiberg und München-Perlach in beiden Richtungen Gefahr durch Gegenstände auf der Fahrbahn” - i `description`, med vägen och orten som plats, under en megafon i samma röda färg.

En rapport får sitt namn efter exakt vad den är (en rödljus- och fartkamera, en kamera i en tunnel, en alkoholkontroll) med gränsen efter - `speed_limit` som attribut - sedan gata och ort, sedan blitzer.de:s egen anmärkning om den i `description` där det finns en. En mobil kamera eller kontroll har communityns bekräftelse: när den senaste gjordes, `confirmed_at`, och hur många, `confirmations` - kortet visar båda, antalet som upp till tre stjärnor. Vikt- och höjdkontroller efterfrågas inte.

Varje rapport säger vem som rapporterade den i `provider` - `tomtom`, `blitzer` eller `lufop` - och kortet kan visa källans logotyp under dess symbol: **Leverantörens logotyp** under **Inställningar → Lista**.

### Hur ofta den tillfrågas

I ett område tillfrågas källan en gång per hämtning - och där svaret kommer tillbaka grupperat, vilket det gör för en stad med fler än några hundra markörer, efterfrågas varje grupp på nytt i en mindre ruta: en cirkel på 10 km över München blev omkring 30 förfrågningar per hämtning. Längs en live-rutt tillfrågas den ruta för ruta, med 6 km mellanrum, högst 40 rutor per hämtning, och bara det som står inom 60 m från ruttens linje behålls - vägen och dess kanter, samma tolerans som Blitzer-integrationen har för en rutt som TomTom räknat ut.

Det har hänt att blitzer.de stängt ute en adress som frågar för ofta, så en timme mellan hämtningarna är en rimlig takt för en post med den här källan på. Varje förfrågan räknas under postens sensor **blitzer.de den här månaden** och installationens total; det finns ingen kvot att ställa dem mot. En hämtning från blitzer.de som misslyckas kostar inte TomToms något: rapporterna den senast gav står kvar tills den svarar igen, och loggen säger det en gång.

Några ord om varifrån det kommer: blitzer.de har inte publicerat något API. Integrationen läser det som webbplatsens egen karta läser, så som Blitzer-integrationen har gjort i åratal - vilket blitzer.de kan ändra eller stänga när de vill, och är skälet till att källan är av tills du slår på den.

## Lufop

Fartkameror, fasta, mobila (bland dem enheterna vid vägarbeten) och rödljuskameror, samt sträckmätningar, från radardatabasen på [lufop.net](https://lufop.net): ett dokumenterat API med en gratis personlig nyckel från [api.lufop.net](https://api.lufop.net/), som anges under **Datakällor** med det enda land som varje post frågar om - en förfrågan gäller ett land, och gratisplanen svarar för Frankrike, Belgien och Schweiz, 200 förfrågningar per dag, 10 per minut och 200 fartkameror per förfrågan. Med en sparad nyckel visar listan de länder som dess plan tillåter.

Integrationen håller varje förfrågan i installationen minst 6,5 s från den förra och frågar av en rutt i cirklar på 5 km var 8:e km, högst 12 per hämtning, så en lång rutt och ett kort intervall är det att hålla ögonen på mot dagens 200.

Fartkamerorna kommer under de fyra typer Lufop kan skilja åt; `provider` säger `lufop`. En kamera som både blitzer.de och Lufop listar - samma typ inom 40 m - är en rapport, blitzer.de:s med dess anmärkning och dess bekräftelser, och `providers` anger båda.

### Lufops dygn

Lufops plan räknar ett dygn i taget, från midnatt till midnatt UTC, så dess förfrågningar räknas också per samma dygn: **Lufop i dag** per post och för installationen, med planens 200 och det som är kvar som attribut, och kvotvarningen säger till - som en reparation och på sensorn **Kvot i fara** - när dagens antal når andelen som är inställd i kvotvarningens avsnitt **Lufop** - 80 % om den inte ändrats, med en egen omkopplare.

Lufops egna siffror gäller där: varje kvart frågar integrationen Lufops nyckeldokument (ett anrop som inte kostar någon kvot) hur många förfrågningar nyckeln har använt i dag och hur många dess plan tillåter - Lufop räknar också allt annat som använder nyckeln, och en betald plans gräns ersätter de 200 kostnadsfria. Sensorn har det som är kvar som `lufop_remaining_today` och planen som `lufop_plan`.

När dagens förfrågningar är slut säger reparationen det med egna ord: Lufop avvisar varje förfrågan fram till midnatt UTC, och reparationen anger den tiden i lokal tid.

![Kortet på tyska på en rutt in till Berlin: rutten med sitt trafikflöde, raden med typer bredvid kartan, ett avstängt körfält från TomTom med sin beskrivning, och en mobil fartkamera från blitzer.de bekräftad av communityn med tre stjärnor](../../../assets/docs/tomtom-card-berlin.png)
