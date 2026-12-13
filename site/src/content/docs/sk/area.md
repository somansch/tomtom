---
title: "Oblasť a sledovač zariadenia"
description: "Polia oblasti a sledovača zariadenia: stred, polomer, druhy hlásení, limity a interval aktualizácie."
---

Oblasť je stredový bod a polomer; sledovač je ten istý kruh okolo miesta, kde sa zariadenie práve nachádza. Obe sa nastavujú rovnako.

## Oblasť (polomer)

| Pole | Popis |
|---|---|
| **Zobrazovaný názov** | Ľubovoľne zvolený názov tohto záznamu. Pomenúva zariadenie záznamu a cez neho každé ID entity (`sensor.home_reports`). Je to aj atribút `area` každej entity. Neskoršie premenovanie je bezpečné: entity sa identifikujú podľa záznamu, nie podľa jeho názvu. |
| **Oblasť** | Presuňte mapu na požadovaný stredový bod a potom upravte kruh polomeru. Hlási sa všetko vnútri, podľa prepínačov v **Hlásenia**. Najviac **50 km** - najväčšia oblasť, ktorú TomTom odpovie v jednej požiadavke, má 10 000 km², čo je štvorec so stranou 100 km. |
| **Hlásenia** | Zoznam trinástich, jeden na druh - pozri [Druhy hlásení](../kinds/). Predvolene sú zaškrtnuté všetky. |
| **Len hlásenia, ktorými si je TomTom istý** | TomTom hodnotí každé hlásenie ako `certain`, `probable`, `risk_of` alebo `improbable`: zápcha nameraná z pohybujúcich sa áut je istá, práce na ceste od správcu cesty pravdepodobné, jediné hlásenie vodiča riziko. Zapnuté - predvolené - ponechá prvé dve. Vypnuté pribalí aj neisté. |
| **Kolóna od tohto zdržania** | Kolóna sa hlási, len čo zdržanie, ktoré jej TomTom nameria, dosiahne toľko minút. Predvolene **0**: každá kolóna, aj niekoľkosekundová; 5 ponechá tie, pre ktoré sa oplatí obchádzka. Kolóna, ku ktorej TomTom zdržanie neposiela, sa počíta ako žiadne. |
| **Počet hlásení** | Horná hranica, koľko hlásení sa naraz sleduje ako entity, najbližšie najprv. Predvolene 20. Centrum mesta má stovky malých uzávierok; limit udrží zoznam entít čitateľný. |
| **Interval aktualizácie** | Minúty medzi dopytmi. Predvolene **60** a je to číslo, na ktoré treba dávať pozor: každý dopyt je jedna požiadavka na Incident Details od TomTom, ktorých je 2 500 mesačne bezplatných - pozri [čo stojí jeden dopyt](../quota/#čo-stojí-jeden-dopyt). **0** vypne automatické dopyty; záznam sa potom obnovuje len cez akciu `tomtom.refresh`. Bez ohľadu na hodnotu sa nový záznam hneď raz načíta a rovnako každý záznam po reštarte. |
| **Počíta sa ako nové** | Koľko minút sa hlásenie počíta ako nové, pre atribút `new` na senzore počtu a odznak NOVÉ na karte. Predvolene 60. **0** označovanie vypne. Aj na stránke zariadenia záznamu, ako číselná entita. |
| **Len tieto cesty** | Čísla ciest oddelené čiarkou, `A8, A99, B2`. Ponechajú sa len hlásenia, ktoré TomTom vedie pod niektorým z nich - napríklad diaľnice cesty do práce bez každej bočnej ulice popri nich. Porovnáva sa bez ohľadu na veľkosť písmen a medzery. Prázdne ponechá každú cestu. |
| **Čierna listina** | ID udalostí oddelené čiarkou, ktoré sa vynechajú. Vlastné aplikácie TomTom ID nikdy nezobrazujú; je to atribút `id` entity hlásenia - alebo `short_id`, jeho koniec za poslednou pomlčkou - v podrobnostiach entity. |

## Sledovač zariadenia (polomer)

Ten istý kruh ako pri oblasti, okolo miesta, kde sa sledovač zariadenia nachádza vo chvíli každého dopytu. Ponúkajú sa len sledovače, ktoré práve hlásia súradnice: ten, ktorý pozná len doma a preč, nemá polohu, okolo ktorej by sa dal urobiť kruh.

| Pole | Popis |
|---|---|
| **Sledovač zariadenia** | Sledovač, ktorý sa má sledovať. |
| **Polomer (metre)** | Aký široký kruh okolo neho prehľadávať, 50 až 50 000 m. Predvolene 1000. |

Všetko ostatné je formulár oblasti, pole po poli. Sledovač bez polohy spôsobí zlyhanie dopytu - entity sú potom nedostupné, namiesto toho, aby hlásili kruh okolo ničoho - a tri neúspešné dopyty za sebou vyvolajú opravu, ktorá uvedie dôvod.
