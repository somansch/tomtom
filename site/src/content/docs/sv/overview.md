---
title: "Översikt"
description: "Vad TomTom-integrationen gör för Home Assistant, vem den är till för, och snabbstarten."
---

Att veta vad som väntar på vägen betyder oftast att öppna en app i telefonen. Den här integrationen tar in TomToms trafikrapporter i Home Assistant: köer, avstängda vägar och körfält, vägarbeten, olyckor, stillastående fordon och vädret på vägen - och, för en pendling, hur lång tid vägen tar just nu. De kan ligga på din dashboard, gå till de aviseringar du redan använder och svara på ”vad händer där ute just nu” utan att du slår upp det.

Du konfigurerar ett område eller en rutt. Ett område är en mittpunkt plus en radie. En rutt räknas ut av TomTom från en start och ett mål - på nytt vid varje hämtning, med stundens trafik. Det TomTom rapporterar där kommer in som `geo_location`-entiteter. De fungerar direkt på Home Assistants [kartkort](https://www.home-assistant.io/dashboards/map/), var och en med sitt avstånd, sin väg, sträckan den omfattar och vad den faktiskt är.

Allt kommer från TomToms egna API:er, med en enda gratis nyckel: Traffic Incident Details för ett områdes rapporter, Routing API för en live-rutt och rapporterna på den, Search API för adresserna en rutt ställs in med, och Traffic Flow-rutorna som kortet lägger över sin karta.

![TomTom-kortet i sina tre format på en rutt från Marietta till Downtown Atlanta: stående och liggande med restiden, trafikfördröjningen, trafikflödet på kartan och längs rutten, olyckan och köerna på vägen, raden med typer och Google Maps-knappen, och det enradiga minimalformatet](../../../assets/docs/tomtom-card-overview.png)

Vanliga skäl att använda den:

- **Få besked i samma ögonblick som något nytt dyker upp.** En pushavisering, ett uppläst meddelande eller vad du redan använder. Den medföljande [blueprinten](blueprint/) ordnar det utan någon YAML.
- **Fråga vad som händer där ute innan du ger dig av.** Ett meddelande som listar allt som rapporteras just nu - vid en bestämd tid, när du lämnar hemmet eller på begäran.
- **Ha koll på hur lång tid vägen tar just nu.** En rutt från start till mål räknas ut vid varje hämtning med stundens trafik: vägen som är snabbast just nu, hur många minuter den tar och hur många av dem som är fördröjning, som sensorer och på kortet - och rapporterna på just den vägen. Se [Rutt](route/).
- **Lägg det på en dashboard.** [TomTom-kortet](card/) följer med integrationen: postens rapporter som en lista, närmast först, med en karta ovanför, vägsträckan som varje rapport omfattar ritad under dess symbol, och restiden stort under titeln. Inget att ladda ner och ingen resurs att registrera.
- **Se hur trafiken flyter.** Kortets karta lägger TomToms trafikflöde över vägarna, hämtat för vyn på skärmen medan du tittar - så en pendling du bevakar visar kön som byggs upp innan den rapporteras. Se [Trafikflöde](card-traffic/).
- **Se det på en karta**, med en symbol per typ av rapport, på en kartkälla per post.
- **Bevaka en pendling i stället för en cirkel.** Låt TomTom räkna ut rutten, så löper sökningen längs den.
- **Skriv ut en rapport på en rad.** Varje entitet har en färdig `summary`, så att ett kort eller en avisering använder ett fält i stället för sex.

TomTom för varje rapport under en av tretton typer: en kö, ett avstängt körfält, en avstängd väg, vägarbete, en olycka, ett stillastående fordon, farliga förhållanden, dimma, regn, halka, vind, översvämning - och det som den inte kan sätta namn på. Var och en är en omkopplare på posten, så att en post kan rapportera enbart avstängningar och olyckor medan en annan tar allt; se [Typer av rapport](kinds/).

En sak till finns bara på kortet, inte i en entitet: [trafikflödet](card-traffic/), vägarna färgade efter hur trafiken rör sig på dem, hämtat för den del av kartan som syns på skärmen och bara medan någon tittar på den.

## Snabbstart

1. **Installera** via [Marketplace (HACS)](installation/#marketplace-hacs) eller [manuellt](installation/#manuellt).
2. Skaffa en gratis TomTom API-nyckel - guiden för den första posten säger hur, och det tar en minut: registrera dig på [developer.tomtom.com](https://developer.tomtom.com/), så väntar nyckeln i instrumentpanelen. Ingen betalningsmetod.
3. Gå till **Inställningar → Enheter och tjänster → Lägg till integration** och sök efter ”TomTom”. Klistra in nyckeln, ställ in standardvärdena som varje ny rutt börjar med - eller lämna dem som de är - och slutför antingen eller gå direkt vidare till din första post: ge den ett namn och välj ett sökläge ([Lägga till ett område, en spårare eller en rutt](setup/)).
4. Välj vad som ska rapporteras: de tretton [typerna av rapport](kinds/). Alla är på som standard.
5. Lägg det på en dashboard. **Lägg till kort → TomTom** ger dig [kortet som följer med integrationen](card/). Eller lägg postens källa `tomtom_<entry>` i [kartkortet](map-card/).
6. Vill du få besked i stället för att slå upp det? Skapa en automation från [blueprinten Report Alerts](blueprint/), som installeras tillsammans med integrationen. Ingen YAML behövs.

Lägg bara till själva integrationen en gång. Varje ytterligare post läggs till med **Lägg till post** på ”TomTom”-rutan - en per område eller rutt, var och en med egna entiteter. Nyckeln efterfrågas en gång och används av alla.

Det är hela konfigurationen. De andra sidorna går djupare in på de enskilda alternativen.
