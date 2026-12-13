---
title: "Přehled"
description: "Co integrace TomTom dělá pro Home Assistant, pro koho je a rychlý start."
---

Vědět, co vás čeká na silnici, obvykle znamená otevřít aplikaci v telefonu. Tato integrace přináší dopravní hlášení TomTomu do Home Assistantu: zácpy, uzavřené silnice a pruhy, práce na silnici, nehody, porouchaná vozidla a počasí na silnici – a u cesty do práce i to, jak dlouho právě teď trvá. Mohou být na vašem dashboardu, napájet oznámení, která už používáte, a odpovědět na otázku „co se tam právě děje“, aniž byste to hledali.

Nastavíte oblast nebo trasu. Oblast je středový bod a okruh. Trasu spočítá TomTom ze startu a cíle – při každém dotazu znovu, s aktuálním provozem. Co tam TomTom hlásí, přichází jako entity `geo_location`. Ty fungují přímo na [mapové kartě](https://www.home-assistant.io/dashboards/map/) Home Assistantu a každá nese svou vzdálenost, svou silnici, úsek, kterého se týká, a to, čím skutečně je.

Vše pochází z vlastních API TomTomu, s jedním bezplatným klíčem: Traffic Incident Details pro hlášení oblasti, Routing API pro živou trasu a hlášení na ní, Search API pro adresy, se kterými se trasa nastavuje, a dlaždice Traffic Flow, které karta klade přes svou mapu.

![Karta TomTom ve svých třech formátech na trase z Marietty do centra Atlanty: na výšku a na šířku s dobou jízdy, zdržením provozem, plynulostí provozu na mapě a podél trasy, nehodou a zácpami na cestě, lištou druhů a tlačítkem Google Maps, a jednořádkový minimální formát](../../../assets/docs/tomtom-card-overview.png)

Typické důvody, proč ji používat:

- **Dozvědět se o novince v okamžiku, kdy se objeví.** Push oznámení, mluvené hlášení nebo cokoli, co už používáte. Dodávaná [šablona](blueprint/) to nastaví bez YAML.
- **Zeptat se před odjezdem, co vás čeká.** Jedna zpráva s výčtem všeho, co je právě hlášeno – v nastavený čas, když odcházíte z domova, nebo na vyžádání.
- **Vědět, jak dlouho cesta právě teď trvá.** Trasa ze startu do cíle se při každém dotazu spočítá s aktuálním provozem: cesta právě teď nejrychlejší, kolik minut zabere a kolik z nich je zdržení, jako senzory i na kartě – a hlášení přesně na této cestě. Viz [Trasa](route/).
- **Dát to na dashboard.** [Karta TomTom](card/) se dodává s integrací: hlášení záznamu jako seznam, od nejbližšího, nad nimi mapa, pod symbolem každého hlášení vykreslený úsek silnice, kterého se týká, a doba jízdy velká pod názvem. Nic ke stažení a žádný zdroj k registraci.
- **Vidět, jak je provoz plynulý.** Mapa karty klade přes silnice plynulost provozu od TomTomu, načítanou pro zobrazený výřez, dokud se díváte – takže sledovaná cesta do práce ukazuje vznikající zácpu dřív, než je nahlášena. Viz [Plynulost provozu](card-traffic/).
- **Vidět to na mapě**, se symbolem pro každý druh hlášení, s jedním mapovým zdrojem na záznam.
- **Sledovat cestu do práce místo kruhu.** Nechte TomTom trasu spočítat a hledání poběží podél ní.
- **Vypsat hlášení na jeden řádek.** Každá entita nese hotové `summary`, takže karta nebo oznámení použije jedno pole místo šesti.

TomTom vede každé hlášení pod jedním ze třinácti druhů: zácpa, uzavřený pruh, uzavřená silnice, práce na silnici, nehoda, porouchané vozidlo, nebezpečné podmínky, mlha, déšť, náledí, vítr, záplavy – a to, co neumí pojmenovat. Každý je přepínačem u záznamu, takže jeden záznam může hlásit jen uzavírky a nehody, zatímco jiný bere vše; viz [Druhy hlášení](kinds/).

Ještě jedna věc existuje jen na kartě, ne v entitě: [plynulost provozu](card-traffic/), silnice obarvené podle toho, jak se na nich provoz hýbe, načítaná pro zobrazenou část mapy, jen dokud se na ni někdo dívá.

## Rychlý start

1. **Nainstalujte** přes [Marketplace (HACS)](installation/#marketplace-hacs) nebo [ručně](installation/#ručně).
2. Získejte bezplatný API klíč TomTom – nastavení prvního záznamu řekne jak a zabere to minutu: zaregistrujte se na [developer.tomtom.com](https://developer.tomtom.com/) a klíč už čeká v dashboardu. Bez platební metody.
3. Přejděte na **Nastavení → Zařízení a služby → Přidat integraci** a vyhledejte „TomTom“. Vložte klíč, nastavte výchozí hodnoty, se kterými začíná každá nová trasa – nebo je nechte, jak jsou – a buď dokončete, nebo pokračujte rovnou k prvnímu záznamu: pojmenujte ho a vyberte režim hledání ([Přidání oblasti, sledovače nebo trasy](setup/)).
4. Zvolte, co hlásit: třináct [druhů hlášení](kinds/). Ve výchozím stavu jsou zapnuté všechny.
5. Dejte to na dashboard. **Přidat kartu → TomTom** vám dá [kartu, která se dodává s integrací](card/). Nebo vložte zdroj záznamu `tomtom_<entry>` do [mapové karty](map-card/).
6. Chcete se to raději dozvědět, než to hledat? Vytvořte automatizaci ze [šablony Report Alerts](blueprint/), která se instaluje spolu s integrací. Bez YAML.

Samotnou integraci přidejte jen jednou. Každý další záznam se přidává přes **Přidat položku** na dlaždici „TomTom“ – jeden na oblast nebo trasu, každý s vlastními entitami. Na klíč se ptá jednou a slouží jim všem.

To je celé nastavení. Ostatní stránky probírají jednotlivé volby podrobněji.
