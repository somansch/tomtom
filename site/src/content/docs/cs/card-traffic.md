---
title: "Plynulost provozu"
description: "Plynulost provozu od TomTomu na mapě karty: odkud dlaždice pocházejí, co stojí a jak se kreslí."
---

**Zobrazit plynulost provozu** pod přepínačem mapy – ve výchozím stavu zapnuto – položí přes mapu dlaždice plynulosti od TomTomu: každá silnice obarvená podle toho, jak se na ní provoz hýbe, od zelené přes žlutou a červenou po tmavě červenou. Dlaždice se dodávají přes integraci – klíč se do prohlížeče nikdy nedostane – a mapa je načítá pro výřez, který ukazuje, znovu při každém dotazu záznamu, takže plynulost je stejně stará jako hlášení vedle ní; a vůbec ne, když se nikdo nedívá. Integrace uchovává dlaždici dvě minuty, takže dvě karty se stejným výřezem sdílejí jedno načtení. Každá dlaždice se počítá u záznamu, který karta ukazovala – na jeho senzoru **Dlaždice plynulosti tento měsíc** – a na TomTom Obecné; bezplatný klíč jich má 200 000 měsíčně a dashboard otevřený celý den jich spotřebuje několik set.

## Obarvení a tlačítko

**Rozložení → Mapa** vybírá obarvení – výchozí od TomTomu ukazuje zpomalení tam, kde se provoz vůbec hýbe; ostatní přidávají volné silnice zeleně, ukazují absolutní rychlost nebo zdržení – a jak krycí se dlaždice kreslí. Je-li volba zapnutá, tlačítko **Provoz** vedle tlačítka obnovení – a jedno pod názvem vyskakovacího okna minimálního formátu – plynulost dočasně zobrazí nebo skryje, vyplněné při zobrazené plynulosti; **Zobrazit tlačítko Provoz** pod **Obecné** ho odebere a plynulost nechá vykreslenou a **Rozložení → Tlačítko Provoz** nastavuje jeho symbol, barvy, pozadí a písmo, stejně jako u tlačítka obnovení. Funguje na obou mapových jádrech Home Assistantu.
