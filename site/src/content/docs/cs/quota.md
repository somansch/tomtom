---
title: "Kvóta"
description: "Co každý dotaz stojí, jak integrace počítá, kdy varuje a co se stane, když je kvóta vyčerpána."
---

Bezplatná úroveň TomTomu je počet požadavků na API za měsíc. Integrace počítá každý požadavek, který odešle, varuje, než měsíční požadavky dojdou, umí omezit denní spotřebu a udržuje každý záznam v chodu, i když některému API žádné nezbývají.

## Co stojí jeden dotaz

| API | K čemu | Zdarma za měsíc |
|---|---|---|
| Traffic Incident Details | hlášení oblasti nebo sledovače: jeden požadavek na dotaz, o jeden víc na každých 10 000 km² hledání. Na trase jeden na pět nových hlášení, vyžádaný jednou | **2 500** |
| Routing | živá trasa a hlášení na ní: jeden požadavek na dotaz v jejích hodinách; v plánovači karty jeden za náhled a jeden při uložení (dva s cestou zpět) | 20 000 |
| Search (Geocoding) | adresy, se kterými se trasa nastavuje; jediné vyhledání, které ověřuje klíč | 20 000 |
| Search API | návrhy při psaní adresy v plánovači karty: jeden požadavek na každou pauzu (od tří písmen) | **2 500** |
| Traffic Flow raster tiles | plynulost na mapě karty: několik na výřez, načítaných znovu při každém dotazu záznamu, dokud se někdo dívá | 200 000 |

Plánovat je třeba podle 2 500 u Incident Details: to jsou asi tři dotazy za hodinu za všechny záznamy instalace dohromady. Při výchozí hodině oblast spotřebuje asi 720 měsíčně; živá trasa jen to, co stojí její nová hlášení, protože hlášení samotná přicházejí s požadavkem Routing. Každý formulář říká, co jeho záznam stojí. Kolik si TomTom účtuje nad bezplatnou úroveň, je na jeho [stránce s ceníkem](https://developer.tomtom.com/pricing).

Co počet snižuje:

- **Delší interval aktualizace** u oblasti nebo sledovače: každý dotaz je jeden požadavek Incident Details. S **0** se záznam načte, jen když o to požádá akce `tomtom.refresh`.
- **Dny a hodiny u trasy**: mimo ně se nic nenačítá.
- Vypnuté **Načítat podrobnosti hlášení** u trasy nebo **Minuty mezi načteními podrobností** pod ním – viz [Trasa (start/cíl)](../route/).
- **Plynulost provozu na méně kartách**: její dlaždice mají vlastní kvótu.

## Jak se počítá

Každý záznam nese senzor **Požadavky TomTom tento měsíc** s počtem podle API jako atributy a vedle něj jeden senzor na API. Zařízení **TomTom Obecné** má totéž za všechny záznamy dohromady, takže měsíční spotřeba je na stránce zařízení i v historii – viz [Vytvořené entity](../entities/). Počítá se, na co se ptá tato integrace: klíč používaný i jinde je u TomTomu výš.

![Diagnostické senzory zařízení TomTom Obecné: všechny požadavky tento měsíc, jedno počítadlo na API včetně blitzer.de a dlaždic plynulosti, Lufop dnes a Kvóta ohrožena se stavem OK](../../../assets/docs/tomtom-quota-check.png)

## Varování, než měsíční požadavky dojdou

Od osmého dne měsíce se počet každého API promítá dosavadním tempem na konec měsíce, s jeho skutečnou délkou. Varování přichází ve dvou stupních, každý jako oprava pod **Nastavení → Systém → Opravy**, která uvádí API a čísla – „14200 z 20000 bezplatných požadavků Routing po 18 dnech; tímto tempem asi 24500 do konce měsíce“:

| Stupeň | Kdy | Oprava |
|---|---|---|
| První | Odhad dosáhne podílu bezplatné kvóty – 80 %, pokud není nastaveno jinak. | **Měsíční požadavky Routing docházejí** |
| Druhý | Odhad dosáhne celé kvóty. | **Kvóta Routing na měsíc nevystačí** |

Obě zmizí samy, jakmile tempo klesne, a s novým měsícem. Senzor **Kvóta ohrožena** u TomTom Obecné je po celou dobu obou zapnutý, pro automatizaci, která to pošle dál, a odhad je na každém senzoru jednotlivého API jako `projected_month`.

## Denní limit Incident Details

Varování nic nezastaví; denní limit ano. **Nejvyšší počet požadavků Incident Details za den** počítá všechny záznamy dohromady od půlnoci do půlnoci UTC. Jakmile je dosažen, do dalšího dne se žádný požadavek Incident Details neposílá – se stejným účinkem, jaký má [vyčerpaná kvóta](#když-je-kvóta-vyčerpána) – a oprava **Denní požadavky Incident Details jsou vyčerpány** uvádí počet, limit a čas jeho konce ve vašem časovém pásmu. **Kvóta ohrožena** je mezitím zapnutá.

**80**, pokud není nastaveno jinak, s čímž 2 500 vystačí na celý měsíc; **0** znamená bez limitu. Jediná oblast dotazovaná každých 15 minut je 96 denně: prodlužte její interval, nebo číslo zvyšte.

## Když je kvóta vyčerpána

TomTom počítá po jednotlivých API a tomu, kterému žádné požadavky nezbývají, odpovídá *insufficient funds*, zatímco ostatní odpovídají dál. Není to odmítnutý klíč: integrace vyvolá opravu **TomTom už nemá volné žádné požadavky Incident Details** s API a měsíčním počtem a každý záznam běží dál s tím, co ještě dostává.

| Záznam | Bez Incident Details |
|---|---|
| Oblast, sledovač | Žádná hlášení TomTomu. Radary z dalších zdrojů a plynulost provozu zůstávají. |
| Trasa | Trasa, její doba jízdy a její hlášení zůstávají. Nová hlášení přicházejí tak, jak je uvádí sama trasa – druh, místo a zdržení – bez celého úseku, čísel silnic, znění od TomTomu a časů. |

- Senzor **Hlášení** daného záznamu po tu dobu uvádí `incident_details_ok: false` a [karta](../card/) to říká nad svým seznamem.
- API se zkusí znovu s dalším požadavkem, který pro ně je, nejdříve hodinu po odmítnutí. Oprava zmizí s první odpovědí a hlášení, která se s ní vrátí, se neoznamují jako nová.
- Bez Routing nelze trasu spočítat: její dotaz selže – viz [když požadavek selže](#když-požadavek-selže).

![Karta na trase z Marietty do centra Atlanty s dobou jízdy, mapou a hlášením o pracích na silnici a nad seznamem s řádkem: Nová hlášení přicházejí bez podrobností: požadavky Incident Details jsou prozatím vyčerpány](../../../assets/docs/tomtom-card-quota-reached.png)

## Nastavení kvóty

**TomTom Nastavení → Nastavit → Upozornění na kvótu** má dva oddíly, oba sbalené, dokud je neotevřete:

| Oddíl | Pole | Výchozí | Co dělá |
|---|---|---|---|
| **TomTom** | **Varovat, když měsíční požadavky docházejí nebo nevystačí** | zapnuto | Oba stupně [měsíčního varování](#varování-než-měsíční-požadavky-dojdou). |
| **TomTom** | **Varovat od tohoto podílu měsíčních požadavků** | 80 % | Kde začíná první stupeň; při 100 % jsou oba stupně jedním. Instalace z doby před verzí 1.1.0 si ponechává svých 100 %. |
| **TomTom** | **Nejvyšší počet požadavků Incident Details za den** | 80 | [Denní limit](#denní-limit-incident-details); 0 znamená bez limitu. |
| **Lufop** | **Upozornit, když denních požadavků dochází nebo došly** | zapnuto | Totéž pro den u Lufopu – viz [Zdroje dat](../data-sources/). |
| **Lufop** | **Upozornit od tohoto podílu denních požadavků** | 80 % | Kde začíná první stupeň u Lufopu; druhý přijde, když jsou spotřebovány všechny denní požadavky. |

Přepínače se týkají varování. Kvóta, kterou TomTom označí za vyčerpanou, a dosažený denní limit se hlásí bez ohledu na ně.

## Když požadavek selže

Požadavek, který TomTom odmítne, způsobí selhání dotazu tam, kde se bez něj záznam neobejde – klíč, který přestal fungovat, nebo trasa, které nezbývají požadavky Routing. Tři neúspěšné dotazy za sebou vyvolají opravu pod **Nastavení → Systém → Opravy**, která uvádí důvod.

TomTom také omezuje bezplatný klíč na pět požadavků za sekundu přes všechna API. Integrace pouští všechny požadavky instalace jednou branou, nejvýše čtyři za sekundu a čtyři současně, takže se do limitu vejde i restart, který spustí všechny záznamy najednou.
