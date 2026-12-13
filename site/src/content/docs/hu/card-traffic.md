---
title: "Forgalomáramlás"
description: "A TomTom forgalomáramlása a kártya térképén: honnan jönnek a csempék, mibe kerülnek, és hogyan rajzolódnak ki."
---

A térkép kapcsolója alatti **Forgalomáramlás megjelenítése** - alapértelmezés szerint bekapcsolva - a TomTom áramlási csempéit fekteti a térképre: minden út aszerint színezett, hogyan halad rajta a forgalom, a zöldtől a sárgán és a piroson át a sötétpirosig. A csempéket az integráció szolgálja ki - a kulcs soha nem jut el a böngészőig -, és a térkép kéri le őket az éppen mutatott nézethez, majd újra, valahányszor a bejegyzés lekérdezése beérkezik, így az áramlás ugyanolyan régi, mint a mellette lévő jelentések; amíg senki sem nézi, egyáltalán nem. Az integráció két percig megőriz egy csempét, így két azonos nézetű kártya közös lekérésen osztozik. Minden csempe annál a bejegyzésnél számít, amelyet a kártya éppen mutatott - az **Áramlási csempék ebben a hónapban** érzékelőjénél -, és a TomTom Általános eszköznél; egy ingyenes kulcsnak havi 200 000 jár belőlük, egy egész nap nyitva lévő irányítópult pedig néhány százat használ el.

## Színezés és gomb

Az **Elrendezés → Térkép** alatt választható a színezés - a TomTom alapértelmezése a torlódást mutatja ott, ahol a forgalom egyáltalán mozog; a többi zölddel hozzáadja a szabad utakat, az abszolút sebességet vagy a késést mutatja -, és hogy a csempék mennyire fedően rajzolódjanak. Bekapcsolt beállításnál egy **Forgalom** gomb a frissítés gomb mellett - és egy a minimális formátum felugró ablakának címe alatt - ideiglenesen mutatja vagy elrejti az áramlást, és ki van töltve, amíg az áramlás látszik; az **Általános** alatti **Forgalom gomb megjelenítése** eltünteti, de az áramlást meghagyja, az **Elrendezés → Forgalom gomb** pedig a szimbólumát, a színeit, a hátterét és a betűjét állítja be, ahogy a frissítés gombét is. A Home Assistant mindkét térképmotorján működik.
