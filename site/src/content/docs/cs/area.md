---
title: "Oblast a sledovač zařízení"
description: "Pole oblasti a sledovače zařízení: střed, okruh, druhy hlášení, limity a interval aktualizace."
---

Oblast je středový bod a okruh; sledovač je tentýž kruh kolem místa, kde se zařízení právě nachází. Obojí se nastavuje stejně.

## Oblast (okruh)

| Pole | Popis |
|---|---|
| **Zobrazovaný název** | Libovolně zvolený název tohoto záznamu. Pojmenuje zařízení záznamu a jeho prostřednictvím každé ID entity (`sensor.home_reports`). Je to také atribut `area` každé entity. Pozdější přejmenování je bezpečné: entity se rozpoznávají podle záznamu, ne podle jeho názvu. |
| **Oblast** | Přetáhněte mapu na požadovaný středový bod a pak upravte kruh okruhu. Hlásí se vše uvnitř, podle přepínačů pod **Hlášení**. Až **50 km** – největší výřez, který TomTom zodpoví jedním požadavkem, je 10 000 km², tedy čtverec o straně 100 km. |
| **Hlášení** | Seznam třinácti položek, jedna za každý druh – viz [Druhy hlášení](../kinds/). Ve výchozím stavu jsou zaškrtnuté všechny. |
| **Jen hlášení, kterými si je TomTom jistý** | TomTom hodnotí každé hlášení jako `certain`, `probable`, `risk_of` nebo `improbable`: zácpa změřená z jedoucích aut je jistá, práce na silnici od správce komunikace pravděpodobné, jednotlivé hlášení řidiče riziko. Zapnuto – výchozí stav – zůstanou první dvě hodnocení. Vypnuto přibudou i nejistá hlášení. |
| **Kolona od tohoto zdržení** | Kolona se hlásí, jakmile zdržení, které pro ni TomTom naměří, dosáhne tolika minut. Výchozí **0**: každá kolona, i několikasekundová; 5 ponechá ty, kvůli kterým stojí za to objet. Kolona, k níž TomTom zdržení neposílá, se počítá jako kolona bez zdržení. |
| **Počet hlášení** | Horní mez, kolik hlášení se současně sleduje jako entity, od nejbližšího. Výchozí 20. Centrum města má stovky malých uzavírek; limit udržuje seznam entit přehledný. |
| **Interval aktualizace** | Minuty mezi dotazy. Výchozí **60**, a je to číslo, které je třeba hlídat: každý dotaz je jeden požadavek na Incident Details TomTomu, kde je zdarma 2 500 měsíčně – viz [co stojí jeden dotaz](../quota/#co-stojí-jeden-dotaz). **0** automatické dotazy vypne; záznam se pak obnovuje jen akcí `tomtom.refresh`. Bez ohledu na tuto hodnotu nový záznam jednou načte data hned a stejně tak každý záznam po restartu. |
| **Platí za nové po** | Kolik minut hlášení platí za nové, pro atribut `new` senzoru počtu a odznak NOVÉ na kartě. Výchozí 60. **0** označování vypne. Najdete to i na stránce zařízení záznamu jako číselnou entitu. |
| **Jen tyto silnice** | Čísla silnic oddělená čárkou, `A8, A99, B2`. Zůstanou jen hlášení, která TomTom vede pod některým z nich – například dálnice cesty do práce bez každé postranní ulice u ní. Na velikosti písmen a mezerách při porovnání nezáleží. Prázdné ponechá každou silnici. |
| **Černá listina** | ID hlášení oddělená čárkou, která se mají vynechat. Vlastní aplikace TomTomu žádné ID neukazují; je to atribut `id` entity hlášení – nebo `short_id`, jeho konec za poslední pomlčkou – v podrobnostech entity. |

## Sledovač zařízení (okruh)

Stejný kruh jako u oblasti, kolem místa, kde se sledované zařízení nachází v okamžiku každého dotazu. Nabízejí se jen sledovače, které právě hlásí souřadnice: takový, který zná jen doma a pryč, nemá polohu, kolem níž by šel kruh položit.

| Pole | Popis |
|---|---|
| **Sledovač zařízení** | Sledovač, který se má sledovat. |
| **Okruh (metry)** | Jak široký kruh kolem něj prohledávat, 50 až 50 000 m. Výchozí 1000. |

Vše ostatní je formulář oblasti, pole po poli. U sledovače bez polohy dotaz selže – entity jsou nedostupné, místo aby hlásily kruh kolem ničeho – a tři neúspěšné dotazy za sebou vyvolají opravu, která uvádí důvod.
