---
title: "Overblik"
description: "Hvad TomTom-integrationen gør for Home Assistant, hvem den er til, og den hurtige start."
---

At vide, hvad der venter på vejen, betyder som regel at åbne en app på telefonen. Denne integration bringer TomToms trafikmeldinger ind i Home Assistant: køer, spærrede veje og vognbaner, vejarbejde, uheld, havarerede køretøjer og vejret på vejen - og, for en pendlertur, hvor længe vejen tager lige nu. De kan stå på dit betjeningspanel, indgå i de notifikationer, du allerede bruger, og svare på "hvad er der derude lige nu", uden at du slår det op.

Du sætter et område eller en rute op. Et område er et midtpunkt plus en radius. En rute beregnes af TomTom fra en start og en destination - igen ved hver forespørgsel, med øjeblikkets trafik. Det, TomTom melder dér, kommer som `geo_location`-entiteter. De virker uden videre på Home Assistants [kort med landkort](https://www.home-assistant.io/dashboards/map/), hver med sin afstand, sin vej, den strækning, den dækker, og hvad den faktisk er.

Alt kommer fra TomToms egne API'er med én gratis nøgle: Traffic Incident Details til et områdes meldinger, Routing API til en live rute og meldingerne på den, Search API til de adresser, en rute sættes op med, og Traffic Flow-fliserne, som kortet lægger over sit landkort.

![TomTom-kortet i sine tre formater på en rute fra Marietta ind til Downtown Atlanta: stående og liggende med rejsetiden, trafikforsinkelsen, trafikflowet på landkortet og langs ruten, uheldet og køerne undervejs, bjælken med typer og Google Maps-knappen, og minimalformatet på én linje](../../../assets/docs/tomtom-card-overview.png)

Typiske grunde til at bruge den:

- **Få besked i det øjeblik, noget nyt dukker op.** En push-notifikation, en talt meddelelse eller det, du allerede bruger. Den medfølgende [blueprint](blueprint/) sætter det op uden YAML.
- **Spørg, hvad der er derude, før du kører.** Én besked med alt, der er meldt i øjeblikket - på et fast tidspunkt, når du tager hjemmefra, eller efter behov.
- **Vid, hvor længe vejen tager lige nu.** En rute fra start til destination beregnes ved hver forespørgsel med øjeblikkets trafik: den vej, der er hurtigst lige nu, minutterne den tager, og hvor mange af dem der er forsinkelse, som sensorer og på kortet - og meldingerne på netop den vej. Se [Rute](route/).
- **Sæt det på et betjeningspanel.** [TomTom-kortet](card/) følger med integrationen: postens meldinger som en liste, nærmeste først, med et landkort over, den vejstrækning, hver melding dækker, tegnet under dens symbol, og rejsetiden stort under titlen. Intet at downloade og ingen ressource at registrere.
- **Se, hvordan trafikken flyder.** Kortets landkort lægger TomToms trafikflow over vejene, hentet for udsnittet på skærmen, mens du kigger - så en pendlertur, du holder øje med, viser køen bygge sig op, før den er meldt. Se [Trafikflow](card-traffic/).
- **Se det på et landkort**, med et symbol pr. type melding, på én kortkilde pr. post.
- **Hold øje med en pendlertur i stedet for en cirkel.** Lad TomTom beregne ruten, og søgningen løber langs den.
- **Skriv en melding på én linje.** Hver entitet har en færdig `summary`, så et kort eller en notifikation bruger ét felt i stedet for seks.

TomTom fører hver melding under en af tretten typer: en kø, en spærret vognbane, en spærret vej, vejarbejde, et uheld, et havareret køretøj, farlige forhold, tåge, regn, glat føre, vind, oversvømmelse - og det, det ikke kan sætte navn på. Hver er en kontakt på posten, så én post kan melde kun spærringer og uheld, mens en anden tager alt; se [Typer af melding](kinds/).

Én ting mere findes kun på kortet, ikke i en entitet: [trafikflowet](card-traffic/), vejene farvet efter, hvordan trafikken bevæger sig på dem, hentet for den del af landkortet, der er på skærmen, og kun mens nogen kigger på det.

## Hurtig start

1. **Installér** via [Marketplace (HACS)](installation/#marketplace-hacs) eller [manuelt](installation/#manuelt).
2. Få en gratis TomTom API-nøgle - opsætningen af den første post fortæller hvordan, og det tager et minut: opret dig på [developer.tomtom.com](https://developer.tomtom.com/), og nøglen ligger klar i dashboardet. Intet betalingsmiddel.
3. Gå til **Indstillinger → Enheder & tjenester → Tilføj integration**, og søg efter "TomTom". Indsæt nøglen, sæt de standardværdier, hver ny rute starter med - eller lad dem stå, som de er - og afslut enten eller gå direkte videre til din første post: giv den et navn, og vælg en søgetilstand ([Tilføj et område, en tracker eller en rute](setup/)).
4. Vælg, hvad der skal meldes: de tretten [typer af melding](kinds/). Alle er slået til som standard.
5. Sæt det på et betjeningspanel. **Tilføj kort → TomTom** giver dig [kortet, der følger med integrationen](card/). Eller sæt postens kilde `tomtom_<entry>` ind i [kortet med landkort](map-card/).
6. Vil du have besked i stedet for at slå det op? Opret en automatisering ud fra [blueprinten Report Alerts](blueprint/), som installeres sammen med integrationen. Ingen YAML nødvendig.

Tilføj kun selve integrationen én gang. Hver yderligere post tilføjes fra "TomTom"-flisens egen **Tilføj emne** - én pr. område eller rute, hver med sine egne entiteter. Der spørges om nøglen én gang, og den bruges af dem alle.

Det er hele opsætningen. De andre sider går mere i dybden med de enkelte indstillinger.
