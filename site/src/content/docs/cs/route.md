---
title: "Trasa"
description: "Trasa, kterou TomTom při každém dotazu spočítá znovu s aktuálním provozem: její pole, senzory a co stojí."
---

Trasa, kterou TomTom spočítá ze startu, cíle a volitelných průjezdních bodů – a při každém dotazu znovu, s aktuálním provozem: cesta právě teď nejrychlejší, jak dlouho trvá, kolik z toho je zdržení a hlášení přesně na této cestě. Každý konec je zóna, bod na mapě nebo adresa; adresa se vyhledá geokodérem TomTomu a před převzetím se ukáže ke kontrole.

## Pole

| Pole | Popis |
|---|---|
| **Vytvořit i cestu zpět** | Druhý záznam, z cíle na start, spočítaný v tomto směru – na dálnici je cesta zpět druhá vozovka a zácpa na jedné není zácpou na druhé. Pojmenuje ho **Název cesty zpět**; třeba „Domů“ a „Práce“. Nabízí se jen při nastavování trasy. |
| **Dny, kdy se trasa udržuje aktuální**, **Od**, **Do** | Kdy se trasa vůbec dotazuje. Mimo tyto hodiny se nic nenačítá – ani trasa, ani hlášení – dokud o to nepožádá akce `tomtom.refresh`. Všechny dny a stejný čas na obou koncích znamenají vždy; rozsah přes půlnoc pokračuje do dalšího dne. Cesta zpět má na témže formuláři vlastní hodiny, protože se jede v jinou denní dobu. |
| **Načítat podrobnosti hlášení** | Zda se zbytek nového hlášení načte z Incident Details: celý úsek, kde začíná a končí, čísla silnic, znění od TomTomu a časy – jeden požadavek na pět nových hlášení. Ve výchozím stavu zapnuto. Vypnuto nestojí trasa ani jeden požadavek Incident Details a její hlášení ukazují, co uvádí sama trasa: druh, místo a zdržení. |
| **Minuty mezi načteními podrobností** | Jak často se načítají podrobnosti, nezávisle na tom, jak často probíhá dotaz na trasu. Prázdné – výchozí – znamená při každém dotazu. Při 30 se nové hlášení objeví hned tak, jak ho uvádí trasa, a jeho podrobnosti následují do půl hodiny: několik hlášení v jednom požadavku a žádný pro kolonu, která mezitím zase zmizela. |

Samotná trasa se zredukuje na několik set bodů a uloží se záznamem; při každém dotazu ji nahradí aktuální trasa. Když se nejrychlejší cestou stane jiná, záznam vyvolá událost `tomtom_route_changed`.

## Co trasa přidává

Živá trasa přináší víc než svá hlášení:

- Tři další senzory: **Doba jízdy**, **Zdržení provozem** a **Délka trasy**, v minutách a kilometrech, s časem bez provozu, typickým časem pro danou hodinu a okamžikem výpočtu jako atributy.
- **Zdržení** je doba jízdy minus čas na volné silnici – ať v cestě stojí cokoli. Vlastní `trafficDelayInSeconds` TomTomu počítá jen zácpy a práce na silnici projížděné krokem stojí minuty, které nepočítá.
- Na [kartě](../card/): doba jízdy velká pod názvem, pod ní řádek, který zeleně, žlutě nebo červeně říká, kolik je provoz, a úseky trasy zpomalené provozem obarvené podél čáry.
- Samotná hlášení přicházejí s každou trasou bez dalšího požadavku: Routing API uvádí, čím trasa vede – zácpa, práce na silnici, uzavírka, nehoda – jako její úseky, každý s ID TomTomu. U nových se zbytek načte z Incident Details – znění od TomTomu, silnice, kde úsek začíná a končí, odkdy a dokdy – pět hlášení na jeden požadavek, a odpověď se uchová, takže zácpa, která trvá hodinu, se načte jednou a ne při každém dotazu. Dokud se podrobnosti nenačtou, hlášení ukazuje, co říká úsek. Načítají se jen hlášení, která záznam zobrazuje – vypnutý druh, zácpa pod hodnotou **Kolona od tohoto zdržení** ani hlášení na černé listině nestojí nic – a **Načítat podrobnosti hlášení** načítání vypne nebo rozloží v čase.

## Doporučeno pro cestu do práce

Jedna trasa tam a cesta zpět, každá s vlastními hodinami – 06:00 až 09:00 ve všední dny pro cestu do práce, 15:00 až 19:00 pro cestu domů – s dotazem každých 15 minut. V těchto hodinách je každý dotaz jeden požadavek Routing plus jeden požadavek Incident Details na pět nových hlášení; mimo ně vůbec žádný.
