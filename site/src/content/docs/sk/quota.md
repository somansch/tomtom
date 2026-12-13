---
title: "Kvóta"
description: "Čo stojí každý dopyt, ako integrácia počíta, kedy varuje a čo sa stane, keď je kvóta vyčerpaná."
---

Bezplatná kvóta TomTom je počet požiadaviek na API a mesiac. Integrácia počíta každú požiadavku, ktorú pošle, varuje skôr, než sa mesačné požiadavky minú, vie obmedziť dennú spotrebu a udrží v chode každý záznam, keď niektorému API žiadne nezostanú.

## Čo stojí jeden dopyt

| API | Na čo sa používa | Bezplatne za mesiac |
|---|---|---|
| Traffic Incident Details | hlásenia oblasti alebo sledovača: jedna požiadavka na dopyt, o jednu viac na každých 10 000 km² hľadania. Na trase jedna na päť nových hlásení, len raz | **2 500** |
| Routing | živá trasa a hlásenia na nej: jedna požiadavka na dopyt v jej hodinách; v plánovači na karte jedna pre náhľad a jedna pri uložení (dve s cestou späť) | 20 000 |
| Search (Geocoding) | adresy, s ktorými sa trasa nastavuje; jedno vyhľadanie, ktoré overí kľúč | 20 000 |
| Search API | návrhy pri písaní adresy v plánovači na karte: jedna požiadavka na prestávku (od troch písmen) | **2 500** |
| Rastrové dlaždice Traffic Flow | plynulosť na mape karty: niekoľko na výrez, pri každom dopyte záznamu načítané znova, kým sa niekto pozerá | 200 000 |

Plánovať treba podľa 2 500 požiadaviek Incident Details: to sú približne tri dopyty za hodinu cez všetky záznamy inštalácie. Pri predvolenej hodine oblasť minie približne 720 mesačne; živá trasa len toľko, koľko stoja jej nové hlásenia, pretože samotné hlásenia prichádzajú s požiadavkou Routing. Každý formulár uvádza, čo jeho záznam stojí. Čo TomTom účtuje nad bezplatnú kvótu, je na jeho [stránke s cenami](https://developer.tomtom.com/pricing).

Čo drží počet nízko:

- **Dlhší interval aktualizácie** pri oblasti alebo sledovači: každý dopyt je jedna požiadavka Incident Details. Pri **0** sa záznam načíta len vtedy, keď o to požiada akcia `tomtom.refresh`.
- **Dni a hodiny na trase**: mimo nich sa nič nenačítava.
- Na trase vypnuté **Načítať podrobnosti hlásení** alebo **Minúty medzi načítaniami podrobností** pod ním - pozri [Trasa (štart/cieľ)](../route/).
- **Plynulosť premávky na menej kartách**: jej dlaždice majú vlastnú kvótu.

## Priebežné počítanie

Každý záznam nesie senzor **Požiadavky TomTom tento mesiac** s počtom podľa API ako atribútmi a vedľa neho jeden senzor na API. Zariadenie **TomTom Všeobecné** má to isté pre všetky záznamy spolu, takže mesačná spotreba je na stránke zariadenia a v histórii - pozri [Vytvorené entity](../entities/). Počítajú to, na čo sa pýta táto integrácia: kľúč používaný aj inde je u TomTom vyššie.

![Diagnostické senzory TomTom Všeobecné: všetky požiadavky tento mesiac, jedno počítadlo na API s blitzer.de a dlaždicami premávky, Lufop dnes a Kvóta ohrozená so stavom OK](../../../assets/docs/tomtom-quota-check.png)

## Varovanie skôr, než sa mesiac minie

Od ôsmeho dňa mesiaca sa počet každého API doterajším tempom premietne na koniec mesiaca, s jeho skutočnou dĺžkou. Varovanie prichádza v dvoch stupňoch, každý ako oprava v **Nastavenia → Systém → Opravy**, ktorá uvádza API a čísla - „14200 z 20000 bezplatných požiadaviek Routing po 18 dňoch; týmto tempom asi 24500 do konca mesiaca“:

| Stupeň | Kedy | Oprava |
|---|---|---|
| Prvý | Odhad dosiahne podiel bezplatnej kvóty - 80 %, ak nie je nastavené inak. | **Mesačné požiadavky Routing dochádzajú** |
| Druhý | Odhad dosiahne celú kvótu. | **Kvóta Routing na mesiac nevystačí** |

Obe zmiznú samy, len čo tempo klesne, a s novým mesiacom. Senzor **Kvóta ohrozená** na TomTom Všeobecné je zapnutý počas oboch, pre automatizáciu, ktorá to pošle ďalej, a odhad je na senzore každého API ako `projected_month`.

## Denný limit Incident Details

Varovanie nič nezastaví; denný limit áno. **Najvyšší počet požiadaviek Incident Details za deň** počíta všetky záznamy spolu od polnoci do polnoci UTC. Len čo sa dosiahne, do ďalšieho dňa sa neposiela žiadna požiadavka Incident Details - s rovnakým účinkom, aký má [vyčerpaná kvóta](#keď-je-kvóta-vyčerpaná) - a oprava **Denné požiadavky Incident Details sú vyčerpané** uvádza počet, limit a čas, kedy sa skončí, vo vašom časovom pásme. **Kvóta ohrozená** je zatiaľ zapnutá.

**80**, ak nie je nastavené inak, vďaka čomu 2 500 vystačí na mesiac; **0** je bez limitu. Jediná oblasť s dopytom každých 15 minút je 96 denne: predĺžte jej interval alebo číslo zvýšte.

## Keď je kvóta vyčerpaná

TomTom počíta podľa API a tomu, ktorému nezostali žiadne požiadavky, odpovie *insufficient funds*, kým ostatné odpovedajú ďalej. To nie je odmietnutý kľúč: integrácia vyvolá opravu **TomTom už nemá voľné žiadne požiadavky Incident Details** s API a mesačným počtom a každý záznam beží ďalej s tým, čo ešte dostáva.

| Záznam | Bez Incident Details |
|---|---|
| Oblasť, sledovač | Žiadne hlásenia TomTom. Radary z ďalších zdrojov a plynulosť premávky zostávajú. |
| Trasa | Trasa, jej čas jazdy a jej hlásenia zostávajú. Nové hlásenia prichádzajú tak, ako ich uvádza samotná trasa - druh, miesto a zdržanie - bez celého úseku, čísel ciest, znenia od TomTom a jeho časov. |

- Senzor **Hlásenia** záznamu má po celý čas `incident_details_ok: false` a [karta](../card/) to uvádza nad svojím zoznamom.
- API sa znova osloví s ďalšou požiadavkou, ktorá preň vznikne, najskôr hodinu po odmietnutí. Oprava zmizne s prvou odpoveďou a hlásenia, ktoré sa s ňou vrátia, sa neohlasujú ako nové.
- Bez Routing sa trasa nedá vypočítať: jej dopyt zlyhá - pozri [keď požiadavka zlyhá](#keď-požiadavka-zlyhá).

![Karta na trase z Marietty do centra Atlanty s časom jazdy, mapou a hlásením o prácach na ceste a nad zoznamom riadok: Nové hlásenia prichádzajú bez podrobností: požiadavky Incident Details sú nateraz vyčerpané](../../../assets/docs/tomtom-card-quota-reached.png)

## Nastavenia kvóty

**TomTom Nastavenia → Konfigurovať → Upozornenie na kvótu** má dve sekcie, obe zložené, kým ich neotvoríte:

| Sekcia | Pole | Predvolené | Čo robí |
|---|---|---|---|
| **TomTom** | **Varovať, keď mesačné požiadavky dochádzajú alebo nevystačia** | zapnuté | Oba stupne [mesačného varovania](#varovanie-skôr-než-sa-mesiac-minie). |
| **TomTom** | **Varovať od tohto podielu mesačných požiadaviek** | 80 % | Kde začína prvý stupeň; pri 100 % sú oba stupne jeden. Inštalácia spred verzie 1.1.0 si ponechá svojich 100 %. |
| **TomTom** | **Najvyšší počet požiadaviek Incident Details za deň** | 80 | [Denný limit](#denný-limit-incident-details); 0 je bez limitu. |
| **Lufop** | **Upozorniť, keď denné požiadavky dochádzajú alebo došli** | zapnuté | To isté pre deň podľa Lufop - pozri [Zdroje údajov](../data-sources/). |
| **Lufop** | **Upozorniť od tohto podielu denných požiadaviek** | 80 % | Kde začína prvý stupeň pre Lufop; druhý príde, keď sú denné požiadavky spotrebované všetky. |

Prepínače platia pre varovania. Kvóta, ktorú TomTom označí za vyčerpanú, a dosiahnutý denný limit sa hlásia bez ohľadu na ne.

## Keď požiadavka zlyhá

Požiadavka, ktorú TomTom odmietne, spôsobí zlyhanie dopytu tam, kde sa záznam bez nej nezaobíde - kľúč, ktorý prestal fungovať, alebo trasa bez zostávajúcich požiadaviek Routing. Tri neúspešné dopyty za sebou vyvolajú opravu v **Nastavenia → Systém → Opravy**, ktorá uvádza dôvod.

TomTom okrem toho obmedzuje bezplatný kľúč na päť požiadaviek za sekundu cez všetky API. Integrácia vedie každú požiadavku inštalácie cez jednu bránu, štyri za sekundu a najviac štyri súčasne, takže reštart, ktorý spustí všetky záznamy naraz, zostane v rámci limitu.
