---
title: "Verkeersstroom"
description: "De verkeersstroom van TomTom op de landkaart van de kaart: waar de tegels vandaan komen, wat ze kosten en hoe ze worden getekend."
---

**De verkeersstroom tonen** onder de schakelaar van de landkaart - standaard aan - legt de stroomtegels van TomTom over de landkaart: elke weg gekleurd naar hoe het verkeer erop rijdt, van groen via geel en rood naar donkerrood. De tegels worden via de integratie aangeleverd - de sleutel bereikt de browser nooit - en door de landkaart opgehaald voor het beeld dat ze toont, en opnieuw bij elke opvraging van het item, zodat de stroom even oud is als de meldingen ernaast; helemaal niet zolang niemand kijkt. De integratie bewaart een tegel twee minuten, zodat twee kaarten met hetzelfde beeld één ophaalactie delen. Elke tegel telt bij het item dat de kaart toonde - op zijn sensor **Stroomtegels deze maand** - en bij TomTom Algemeen; een gratis sleutel heeft er 200.000 per maand, en een dashboard dat de hele dag openstaat gebruikt er een paar honderd.

## Kleuring en knop

**Lay-out → Landkaart** kiest de kleuring - TomToms standaard toont congestie waar het verkeer überhaupt rijdt; de andere voegen de vrije wegen in groen toe, tonen de absolute snelheid, of de vertraging - en hoe dekkend de tegels worden getekend. Met de optie aan toont of verbergt een knop **Verkeer** naast de vernieuwknop - en een onder de titel van de pop-up van het minimale formaat - de stroom voor het moment, gevuld zolang de stroom getoond wordt; **De knop Verkeer tonen** onder **Algemeen** haalt hem weg en laat de stroom getekend, en **Lay-out → Knop Verkeer** bepaalt zijn symbool, zijn kleuren, zijn achtergrond en zijn lettertype, zoals bij de vernieuwknop. Werkt op beide kaartengines van Home Assistant.
